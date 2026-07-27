const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// export const api = {
//   async register(data: any) {
//     const res = await fetch(`${API_URL}/auth/register`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(data),
//     });
//     return res.json();
//   },

//   async login(data: any) {
//     const form = new FormData();
//     form.append("username", data.email);
//     form.append("password", data.password);

//     const res = await fetch(`${API_URL}/auth/login`, {
//       method: "POST",
//       body: form,
//     });
//     return res.json();
//   },

//   async getCourses(token: string) {
//     const res = await fetch(`${API_URL}/courses`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     return res.json();
//   },

//   async aiChat(query: string, token: string, context: string = "") {
//     const res = await fetch(`${API_URL}/ai/chat`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({ query, context }),
//     });
//     return res.json();
//   },
// };

///////////////////////////
export const api = {
  async register(data: any) {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async login(data: any) {
    const form = new FormData();
    form.append("username", data.email);
    form.append("password", data.password);

    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      body: form,
    });
    return res.json();
  },

  async getCourses(token: string) {
    const res = await fetch(`${API_URL}/courses`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  },

  async getCourseById(id: number, token: string) {
    const res = await fetch(`${API_URL}/courses/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  },

  async enrollCourse(courseId: number, token: string) {
    const res = await fetch(`${API_URL}/courses/${courseId}/enroll`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  },

  async aiChat(query: string, token: string) {
    const res = await fetch(`${API_URL}/ai/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ query }),
    });
    return res.json();
  },
};