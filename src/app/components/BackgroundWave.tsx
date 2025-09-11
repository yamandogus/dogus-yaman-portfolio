"use client"
export default function BackgroundWave() {
  return (
    <div className="fixed inset-0 -z-10">
      <div 
        className="w-full h-full" 
        style={{
          backgroundColor: '#1a202c',
        }} 
      />
    </div>
  );
}
