import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error Boundary caught:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            textAlign: "center",
            marginTop: "100px",
            padding: "20px",
          }}
        >
          <h2 style={{ color: "red" }}>Something went wrong 🚨</h2>

          <p style={{ color: "#555" }}>
            {this.state.error?.message || "Unexpected error occurred"}
          </p>

          <button
            onClick={this.handleReload}
            style={{
              marginTop: "20px",
              padding: "10px 15px",
              background: "#2a9d8f",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;