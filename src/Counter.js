import React, { useState, useEffect } from "react";
import "./App.css"

export default function CancerAwareness() {
    const [quote, setQuote] = useState("Loading quote...");
    const [author, setAuthor] = useState("");

    const fetchQuote = async () => {
        try {
            const res = await fetch("https://dummyjson.com/quotes");
            const data = await res.json();
            const randomIndex = Math.floor(Math.random() * data.quotes.length);
            setQuote(data.quotes[randomIndex].quote);
            setAuthor(data.quotes[randomIndex].author);
        } catch (err) {
            console.error("Error fetching quote:", err);
            setQuote("Stay strong, keep fighting, and never lose hope ❤️");
            setAuthor("Unknown");
        }
    };

    useEffect(() => {
        fetchQuote();
    }, []);


    return (
        <div style={styles.container}>
            <header className="parent" style={styles.header}>
                
                <div className="child1">
                    <h1 style={{ marginTop: "2rem" }}>Cancer Awareness & Support</h1>
                <p>Together, we can spread hope, strength, and awareness.</p>
                <img
                    src="https://img.freepik.com/premium-vector/isolated-pink-ribbon-vector-icon-versatile-design-breast-cancer-campaigns_1105246-1546.jpg?w=1480"
                    alt="Cancer Awareness"
                    style={styles.banner}
                />
                </div>
                <div className="child2">
                    <p style={{ fontSize: "1.2rem", fontWeight: "500" }}>{quote}</p>
                <p style={{ marginTop: "1rem", fontStyle: "italic", color: "#f9f9f9" }}>
                    — {author}
                </p>
                <button
                    onClick={fetchQuote}
                    style={{
                        marginTop: "1.5rem",
                        background: "#000000ff",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        padding: "0.6rem 1.2rem",
                        cursor: "pointer",
                    }}
                >
                    New Quote
                </button>
                </div>
                

                
            </header>

            <section style={styles.section}>
                <h2>Contact Us</h2>
                <form style={styles.form}>
                    <input type="text" placeholder="Name" style={styles.input} />
                    <input type="email" placeholder="Email" style={styles.input} />
                    <textarea placeholder="Message" rows="4" style={styles.textarea} />
                    <button type="submit" style={styles.button}>
                        Send Message
                    </button>
                </form>
            </section>
        </div>
    );
}

const styles = {
    container: {
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#fff5f8",
        color: "#333",
        margin: 0,
        padding: 0,
    },
    header: {
        textAlign: "center",
        backgroundColor: "#ff6fa5",
        color: "white",
        padding: "40px 10px",
    },
    banner: {
        width: "180px",
        maxHeight: "300px",
        objectFit: "cover",
        borderRadius: "10px",
        marginTop: "15px",
    },
    section: {
        textAlign: "center",
        padding: "30px 20px",
    },
    form: {
        maxWidth: "400px",
        margin: "0 auto",
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    },
    input: {
        width: "100%",
        padding: "10px",
        marginBottom: "15px",
        border: "1px solid #ccc",
        borderRadius: "5px",
    },
    textarea: {
        width: "100%",
        padding: "10px",
        marginBottom: "15px",
        border: "1px solid #ccc",
        borderRadius: "5px",
        resize: "none",
    },
    button: {
        width: "100%",
        padding: "10px",
        backgroundColor: "#ff6fa5",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
    },
};
