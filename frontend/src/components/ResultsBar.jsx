// import React from 'react';

// export default function ResultsBar({ option, percent, count }) {
//   return (
//     <div style={{ marginBottom: 8 }}>
//       <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//         <div>{option}</div>
//         <div>{count} ({Math.round(percent)}%)</div>
//       </div>
//       <div style={{
//         height: 16,
//         background: '#eee',
//         borderRadius: 4,
//         overflow: 'hidden',
//         marginTop: 4
//       }}>
//         <div style={{ height: '100%', width: `${percent}%`, background: '#6A5CFF' }} />
//       </div>
//     </div>
//   );
// }

// src/components/ResultsBar.js

import React from 'react';

// MODIFIED: Now accepts an `isCorrect` prop
export default function ResultsBar({ option, percent, count, isCorrect = false }) {
  // Determine bar color based on whether it's the correct answer
  const barColor = isCorrect ? '#28a745' : '#6A5CFF'; // Green for correct, purple for others

  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: isCorrect ? 'bold' : 'normal' }}>
        <div>{option}</div>
        <div>{count} ({Math.round(percent)}%)</div>
      </div>
      <div style={{
        height: 16,
        background: '#eee',
        borderRadius: 4,
        overflow: 'hidden',
        marginTop: 4
      }}>
        <div style={{ height: '100%', width: `${percent}%`, background: barColor, transition: 'width 0.3s ease-in-out' }} />
      </div>
    </div>
  );
}