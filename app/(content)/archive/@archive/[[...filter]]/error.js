"use client";

export default function FilterError({ error }) {
  return (
    <div id="error">
      <h2>An Error occurred</h2>
      <p>Invalid Path.</p>
      <p>{error.message}</p>
    </div>
  );
}
