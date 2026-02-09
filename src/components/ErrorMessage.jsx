function ErrorMessage({ message = "Something went wrong." }) {
    return (
        <div style={{ padding: "1rem", textAlign: "center" }}>
            <p>{message}</p>
        </div>
    );
}

export default ErrorMessage;
