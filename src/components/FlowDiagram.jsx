import './FlowDiagram.css';

const FlowDiagram = ({ steps }) => (
    <div className="flow">
        {steps.map((step, i) => (
            <div key={step} className="flow-item">
                <div className="flow-step">{step}</div>
                {i < steps.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
            </div>
        ))}
    </div>
);

export default FlowDiagram;
