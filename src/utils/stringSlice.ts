const sliceIfNeeded = (value: string, maxSize: number) => {
    if (! value) {
        return '';
    }
 
    return (value.length < maxSize) ? value : value.slice(0, maxSize) + '...';
 }
 
 export default sliceIfNeeded; 