const SITE = "bloglesliehurtado.wordpress.com";
const API = `https://public-api.wordpress.com/rest/v1.1/sites/${SITE}`;

export interface Post {
    ID: number;
    title: string;
    content: string;
    excerpt: string;
    date: string;
}

export async function getPosts(): Promise<Post[]> {
    const res = await fetch(`${API}/posts?fields=ID,title,content,excerpt,date`);
    if (!res.ok) throw new Error(`WordPress API error: ${res.status}`);
    const data: { posts: Post[] } = await res.json();
    return data.posts;
}