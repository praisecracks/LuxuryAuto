// components/ErrorBoundary.jsx
import React from "react";
class ErrorBoundary extends React.Component {
  constructor(props){ super(props); this.state={hasError:false, error:null}; }
  static getDerivedStateFromError(err){ return { hasError:true, error:err }; }
  componentDidCatch(err, info){ console.error("Captured error:", err, info); }
  render(){
    if(this.state.hasError){
      return (
        <div className="p-6 bg-black/60 text-yellow-300 rounded-md">
          <h3>3D model failed to load</h3>
          <p className="text-sm">{this.state.error?.message || "Unknown error"}</p>
        </div>
      );
    }
    return this.props.children;
  }
}
export default ErrorBoundary;
