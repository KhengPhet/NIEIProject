export async function getHomePage() {
    try {
        const res = await fetch("http://localhost:3000/bigPage");
        const e = await res.json();
        return e;
    } catch {
        console.log("not found....!");
        return null;
    }
}

export async function getViewsPage() {
    try {
        const res = await fetch("http://localhost:3000/bigPage/ViewPage");
        const d = await res.json();
        return d;
    } catch {
        console.log("not found....!");
        return null;
    }
}
