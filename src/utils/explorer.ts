export type Explorable = 'bucket' | 'registry';

export interface BucketObject {
    type: 'file' | 'folder';
    name: string;
    path: string;
    size: number | null;
    updated_at: string | null;
}

export interface Image {
    name: string;
    reference: string;
    updated_at: string | null;
}

export interface ImageVersion {
    digest: string;
    tags: string[];
    reference: string;
    size: number | null;
    updated_at: string | null;
}

//? the API reads the content with these keys: without them it answers a 405
export const canExplore = (resource: any) => Boolean(resource?.endpoint && resource?.access_key && resource?.secret_key);

export const explorerLink = (kind: Explorable, id: string | number, isAdmin: boolean) => `${isAdmin ? '/admin' : ''}/${kind}/${id}/explore`;

export const explorerApi = (kind: Explorable, id: string | number, isAdmin: boolean, provider: string, region: string) =>
    isAdmin ? `/admin/${kind}/${id}` : `/${kind}/${provider}/${region}/${id}`;

export const formatSize = (bytes: number | null) => {
    if (bytes === null || bytes === undefined) return '';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let value = bytes;
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) {
        value /= 1024;
        unit++;
    }
    return `${unit === 0 ? value : value.toFixed(1)} ${units[unit]}`;
};

//? "a/b/" gives a (a/) then b (a/b/)
export const parentFolders = (path: string) => {
    const names = path.split('/').slice(0, -1);
    return names.map((name, i) => ({ name, path: names.slice(0, i + 1).join('/') + '/' }));
};

export const shortDigest = (digest: string) => digest.replace(/^(sha256:.{12}).+$/, '$1');
