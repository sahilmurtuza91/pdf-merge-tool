const PDFMergerModule = require('pdf-merger-js');
const PDFMerger = PDFMergerModule.default;
var merger = new PDFMerger();

const mergpdf=async (p1, p2) => {
  await merger.add(p1);  
  await merger.add(p2);

  // Set metadata
  await merger.setMetadata({
    producer: "pdf-merger-js based script",
    author: "Sahil Murtuza",
    creator: "Sahil Murtuza",
    title: "MErgePDF"
  });
  let d=new Date().getTime();
  await merger.save(`public/${d}.pdf`); 
  return d;
}
module.exports = { mergepdfs: mergpdf };