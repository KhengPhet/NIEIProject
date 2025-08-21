export async function getHomePage() {
    try{
        const res = await fetch("http://localhost:3000/Destinations");
        const e = await res.json();
        return e;
    }catch{
        console.log("not found....!");
        return null;
    }
}
