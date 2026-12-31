export interface DockerLogin {
    server: string;
    username: string;
    password: string;
    image: string;
    expires_at: string | null;
}

export const MASKED_PASSWORD = '********';

const quoted = (value: string) => `'${value.replaceAll("'", `'\\''`)}'`;

//? the password goes through the standard input: some are too long, or refused, on the command line
export const dockerLoginCommand = (login: DockerLogin, password = login.password) =>
    `printf '%s' ${quoted(password)} | docker login ${login.server} --username ${quoted(login.username)} --password-stdin`;

export const dockerPushCommand = (login: DockerLogin) => `docker tag my-image ${login.image} && docker push ${login.image}`;
