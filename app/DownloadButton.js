'use client';
export default function DownloadButton() {
  function download() {
    const title = document.title;
    document.title = 'Irshad_Ahmad_Dar_Resume'; // used as the PDF file name
    window.print();
    setTimeout(() => { document.title = title; }, 1000);
  }
  return <button type="button" onClick={download}
    style={{ width: '100%', margin: '1rem 0', padding: '.8rem', fontSize: '1rem' }}>Download PDF</button>;
}
