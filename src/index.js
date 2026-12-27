const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,Authorization",
  "Content-Type": "application/json; charset=utf-8"
};

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: corsHeaders });
const makeId = () => crypto.randomUUID();

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "") || "/";

    try {
      if (path === "/api/health" && request.method === "GET") {
        const result = await env.DB.prepare("SELECT 1 AS ok").first();
        return json({ app: "EXAM PRO API", status: result?.ok === 1 ? "healthy" : "degraded", database: "connected" });
      }

      if (path === "/api/schools" && request.method === "GET") {
        const { results } = await env.DB.prepare(
          "SELECT id, name, code, board, academic_year, medium, created_at FROM schools ORDER BY created_at DESC LIMIT 100"
        ).all();
        return json({ success: true, data: results });
      }

      if (path === "/api/schools" && request.method === "POST") {
        const body = await request.json();
        if (!body.name || typeof body.name !== "string" || !body.name.trim()) return json({ success: false, error: "School name is required" }, 400);
        const id = makeId();
        await env.DB.prepare(
          "INSERT INTO schools (id, name, code, board, academic_year, medium) VALUES (?, ?, ?, ?, ?, ?)"
        ).bind(id, body.name.trim(), body.code || null, body.board || null, body.academic_year || null, body.medium || "English").run();
        return json({ success: true, data: { id, name: body.name.trim() } }, 201);
      }

      if (path === "/api/questions" && request.method === "GET") {
        const schoolId = url.searchParams.get("school_id");
        if (!schoolId) return json({ success: false, error: "school_id is required" }, 400);
        const subjectId = url.searchParams.get("subject_id");
        let query = "SELECT id, subject_id, class_id, chapter, topic, question_text, question_type, difficulty, marks, language, source, created_at FROM questions WHERE school_id = ?";
        const values = [schoolId];
        if (subjectId) { query += " AND subject_id = ?"; values.push(subjectId); }
        query += " ORDER BY created_at DESC LIMIT 500";
        const { results } = await env.DB.prepare(query).bind(...values).all();
        return json({ success: true, data: results });
      }

      if (path === "/api/questions" && request.method === "POST") {
        const body = await request.json();
        if (!body.school_id || !body.question_text || !body.question_text.trim()) return json({ success: false, error: "school_id and question_text are required" }, 400);
        const id = makeId();
        const allowedTypes = ["mcq", "fill_blank", "true_false", "one_word", "short", "long", "numerical", "diagram"];
        const allowedDifficulty = ["easy", "medium", "hard"];
        const type = allowedTypes.includes(body.question_type) ? body.question_type : "short";
        const difficulty = allowedDifficulty.includes(body.difficulty) ? body.difficulty : "medium";
        await env.DB.prepare(`INSERT INTO questions
          (id, school_id, subject_id, class_id, chapter, topic, question_text, question_type, difficulty, marks, options_json, answer_text, explanation, language, source)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
          .bind(id, body.school_id, body.subject_id || null, body.class_id || null, body.chapter || null, body.topic || null,
            body.question_text.trim(), type, difficulty, Number(body.marks) > 0 ? Number(body.marks) : 1,
            body.options ? JSON.stringify(body.options) : null, body.answer_text || null, body.explanation || null,
            body.language || "English", body.source === "ai" || body.source === "imported" ? body.source : "manual").run();
        return json({ success: true, data: { id } }, 201);
      }

      return json({ success: false, error: "Route not found" }, 404);
    } catch (error) {
      return json({ success: false, error: "Internal server error", detail: error.message }, 500);
    }
  }
};
