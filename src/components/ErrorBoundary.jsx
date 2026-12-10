
import { Component } from "react";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false,
        };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.error("Błąd aplikacji:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="error-boundary">
                    <h2>Coś poszło nie tak.</h2>
                    <p>Wystąpił nieoczekiwany błąd. Odśwież stronę i spróbuj ponownie.</p>
                    <button onClick={() => window.location.reload()}>
                        Odśwież stronę
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
