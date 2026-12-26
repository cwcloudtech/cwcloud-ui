const cloudResourceName = (resource: any) => {
    return resource.hash ? `${resource.name}-${resource.hash}` : resource.name
}

export default cloudResourceName;
