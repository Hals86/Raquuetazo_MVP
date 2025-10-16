// component created for testing supabase connection


export async function GET() {

    const { data, error } = await supabase.from("users").select("*").limit(1);

    if (error) {
        console.error("Supabase error:", error);
        return new Response(JSON.stringify({ error: "Failed to fetch user" }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }

    return new Response(JSON.stringify({ status: "ok", data }), { status: 200 });


}