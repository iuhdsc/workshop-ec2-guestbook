import { useState, useEffect } from "react";

interface Message {
  _id: string;
  name: string;
  content: string;
  createdAt: string;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [name, setName] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  // Gọi API lấy tin nhắn khi vào trang
  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/messages");
      const data = await res.json();
      setMessages(data);
    } catch (error) {
      console.error("Lỗi lấy tin nhắn:", error);
    }
  };

  useEffect(() => {
    const fetchMessagesFirst = async () => {
      try {
        const res = await fetch("/api/messages");
        const data = await res.json();
        setMessages(data);
      } catch (error) {
        console.error("Lỗi lấy tin nhắn:", error);
      }
    };
    fetchMessagesFirst();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !content) return alert("Vui lòng điền đủ tên và nội dung!");

    setLoading(true);
    try {
      await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, content }),
      });
      // Reset form và load lại danh sách
      setName("");
      setContent("");
      fetchMessages();
    } catch (error) {
      console.error("Lỗi gửi tin:", error);
    }
    setLoading(false);
  };

  // Styles đơn giản
  const styles = {
    container: {
      maxWidth: "600px",
      margin: "50px auto",
      fontFamily: "Arial, sans-serif",
      padding: "20px",
    } as React.CSSProperties,
    header: { textAlign: "center", color: "#FF9900" } as React.CSSProperties, // Màu AWS ;)
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      marginBottom: "30px",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "8px",
    } as React.CSSProperties,
    input: {
      padding: "10px",
      fontSize: "16px",
      borderRadius: "4px",
      border: "1px solid #ccc",
    } as React.CSSProperties,
    button: {
      padding: "10px",
      background: "#232F3E",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "16px",
    } as React.CSSProperties,
    list: { listStyle: "none", padding: 0 } as React.CSSProperties,
    item: {
      background: "#f9f9f9",
      padding: "15px",
      borderBottom: "1px solid #eee",
      marginBottom: "10px",
      borderRadius: "4px",
    } as React.CSSProperties,
    meta: { fontSize: "12px", color: "#666" } as React.CSSProperties,
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>☁️ AWS Cloud Guestbook ☁️</h1>

      {/* Form nhập liệu */}
      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          style={styles.input}
          placeholder="Tên của bạn?"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          style={styles.input}
          placeholder="Nhắn gửi lời yêu thương..."
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button style={styles.button} disabled={loading}>
          {loading ? "Đang gửi..." : "Gửi Lời Nhắn"}
        </button>
      </form>

      {/* Danh sách tin nhắn */}
      <h3 style={{ borderBottom: "2px solid #FF9900", paddingBottom: "10px" }}>
        Lưu bút ({messages.length})
      </h3>
      <ul style={styles.list}>
        {messages.map((msg) => (
          <li key={msg._id} style={styles.item}>
            <strong>{msg.name}</strong>
            <p style={{ margin: "5px 0" }}>{msg.content}</p>
            <span style={styles.meta}>
              🕒 {new Date(msg.createdAt).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
