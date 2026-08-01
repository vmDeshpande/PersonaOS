export function getResourceLink(
    title: string,
    type: string,
) {
    switch(type){

        case "youtube":
            return `https://www.youtube.com/results?search_query=${encodeURIComponent(title)}`;

        case "documentation":
            return `https://www.google.com/search?q=${encodeURIComponent(title)}`;

        case "course":
            return `https://www.google.com/search?q=${encodeURIComponent(title)}`;

        case "book":
            return `https://www.google.com/search?q=${encodeURIComponent(title)}`;

        default:
            return `https://www.google.com/search?q=${encodeURIComponent(title)}`;
    }
}