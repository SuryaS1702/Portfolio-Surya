type TSection = { p: string; h2: string; content?: string; };
type TConfig = { html: { title: string; fullName: string; email: string; }; hero: { name: string; p: string[]; }; contact: { form: { name: { span: string; placeholder: string; }; email: { span: string; placeholder: string; }; message: { span: string; placeholder: string; }; }; } & TSection; sections: { about: Required<TSection>; experience: TSection; feedbacks?: TSection; works: Required<TSection>; }; };
export const config: TConfig = {
 html: { title: "Surya Prabha B S — Portfolio", fullName: "Surya Prabha B S", email: "suryaprabha99944@gmail.com" },
 hero: { name: "Surya Prabha", p: ["Aspiring Full Stack Developer", "B.E. Computer Science and Engineering (AI & ML) student at Ramco Institute of Technology. Interested in building useful, user-friendly web applications."] },
 contact: { p: "Get in touch", h2: "Contact.", form: { name: { span: "Your Name", placeholder: "What's your name?" }, email: { span: "Your Email", placeholder: "What's your email?" }, message: { span: "Your Message", placeholder: "What do you want to say?" } } },
 sections: {
  about: { p: "Introduction", h2: "About Me.", content: "I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Ramco Institute of Technology, Rajapalayam (2025–2029), with a CGPA of 7.26/10. I am interested in Full Stack Web Development and software development. I have knowledge of C, C++, Java, JavaScript, HTML, CSS, SQL and MySQL. I completed a Full Stack Web Development internship at Anjana Infotech, where I gained practical exposure to frontend and backend development, web application concepts and real-time development practices. I enjoy learning new technologies and improving my problem-solving skills." },
  experience: { p: "My practical experience", h2: "Internship Experience." },
  works: { p: "Academic work", h2: "Projects.", content: "A project exploring machine learning techniques for disease prediction, including data processing and prediction concepts." }
 }
};
