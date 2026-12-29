ARG NODE_VERSION=22.13-alpine
ARG NGINX_VERSION=1.26.3-alpine
ARG ALPINE_VERSION=3.23

# Stage web cli: cwc compiled for the browsers, from its release given by cli.yaml

FROM alpine:${ALPINE_VERSION} AS cwc_release

ARG CWC_RELEASES_URL=https://gitness.cwcloud.tech/oss/cwcloud/cwc/-/releases

WORKDIR /web-cli

COPY cli.yaml /cli.yaml

RUN set -eu; \
    version="$(sed -n 's/^version: *"\{0,1\}\([^" ]*\).*/\1/p' /cli.yaml)"; \
    archive="cwc_${version}_js_wasm.tar.gz"; \
    url="${CWC_RELEASES_URL}/v${version}/downloads"; \
    cd /tmp; \
    wget -q -O "${archive}" "${url}/cwcloud/${archive}"; \
    wget -q -O checksums.txt "${url}/checksums.txt"; \
    sed -n "s#cwcloud/${archive}\$#${archive}#p" checksums.txt | grep . > "${archive}.sha256"; \
    sha256sum -c "${archive}.sha256"; \
    tar -xzf "${archive}" -C /web-cli cwc.wasm wasm_exec.js; \
    gzip -9 -k /web-cli/cwc.wasm

# Only the files, for the development too: docker build --target web_cli --output public/web-cli .

FROM scratch AS web_cli

COPY --from=cwc_release /web-cli/ /

# Stage build

FROM node:${NODE_VERSION} AS cloud_ui_builder

WORKDIR /app

COPY package*.json /app/
COPY pnpm* /app/
COPY .env.dist /app/.env
COPY VERSION /app/VERSION

RUN npm i -g pnpm

RUN pnpm install

COPY ./ /app/

RUN pnpm run build

# Stage run

FROM nginx:${NGINX_VERSION} AS cloud_ui

COPY .docker/nginx/default.conf /etc/nginx/conf.d/default.conf

COPY .docker/nginx/docker-entrypoint.sh /docker-entrypoint.sh

COPY --from=cloud_ui_builder /app/build/ /usr/share/nginx/html

COPY --from=cloud_ui_builder /app/manifest.json /usr/share/nginx/html/manifest.json

COPY --from=web_cli / /usr/share/nginx/html/web-cli/

RUN chmod +x /docker-entrypoint.sh

ENTRYPOINT ["/docker-entrypoint.sh"]

CMD [ "nginx", "-g","daemon off;" ]
