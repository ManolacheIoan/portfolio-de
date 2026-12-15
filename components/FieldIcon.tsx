/** Line icons for the fields of interest (24×24, stroke = currentColor). */
const paths: Record<string, string> = {
  // wall socket
  socket: "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z M12 7.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9Z M10.2 12h.01 M13.8 12h.01",
  // pylon with wires
  pylon: "M9 21l3-15 3 15 M10.2 15h3.6 M10.9 11h2.2 M6 8h12 M7.5 11h9 M12 6V3 M2 9.5q4 2 4-1.5 M22 9.5q-4 2-4-1.5",
  // controller with I/O
  plc: "M4 6h16v12H4z M8 6v12 M11 9h6 M11 12h6 M11 15h3 M6 9v.01 M6 12v.01 M6 15v.01",
  // network
  network: "M12 3v5 M5 13v-2h14v2 M12 8v3 M3 13h4v4H3z M10 13h4v4h-4z M17 13h4v4h-4z M9.5 3h5",
  // spark / new idea
  spark: "M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.6 5.6l2.1 2.1 M16.3 16.3l2.1 2.1 M5.6 18.4l2.1-2.1 M16.3 7.7l2.1-2.1 M12 9a3 3 0 1 1 0 6a3 3 0 0 1 0-6Z",
  // plus in a circle
  plus: "M12 3a9 9 0 1 1 0 18a9 9 0 0 1 0-18Z M12 8v8 M8 12h8",
  // document with check
  doc: "M7 3h7l4 4v14H7z M14 3v4h4 M9.5 14l2 2 3.5-4",
};

export function FieldIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name] ?? paths.doc} />
    </svg>
  );
}
