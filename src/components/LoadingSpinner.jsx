function LoadingSpinner({ message = "Loading..." }) {
    return (
        <div style={{ padding: "1rem", textAlign: "center" }}>
            <p>{message}</p>
        </div>
    );
}

export default LoadingSpinner;
