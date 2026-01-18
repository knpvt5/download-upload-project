const htmlFileList = document.getElementById("fileList");

const res = await fetch("http://localhost:3000/");

const filesArr = await res.json();

// const arr = [1, 2, 3, 4, 5];

function reRenderLinks(files) {
  htmlFileList.innerHTML = "";
  files.forEach((item) => {
    const liContainer = document.createElement("li");
    liContainer.style.marginBottom = "10px";

    // Main link
    const a = document.createElement("a");
    a.textContent = item;
    a.href = `http://localhost:3000/${item}`;
    a.style.display = "inline-block";
    a.style.marginRight = "10px";
    liContainer.appendChild(a);

    // Preview link
    const previewLink = document.createElement("a");
    previewLink.textContent = "👁️";
    previewLink.href = `http://localhost:3000/${item}?preview`;
    previewLink.style.display = "inline-block";
    previewLink.style.marginRight = "10px";
    previewLink.style.fontSize = "12px";
    liContainer.appendChild(previewLink);

    // Download link
    const downloadLink = document.createElement("a");
    downloadLink.textContent = "⬇️";
    downloadLink.href = `http://localhost:3000/${item}?download`;
    downloadLink.style.display = "inline-block";
    downloadLink.style.fontSize = "12px";
    liContainer.appendChild(downloadLink);

    htmlFileList.appendChild(liContainer);
  });
}

reRenderLinks(filesArr);

async function getFiles(url) {
  const res = await fetch(url);
  const files = await res.json();
  console.log(files);
  return files;
}

async function callWithLink(url) {
  console.log("button clicked");
  const urlObj = new URL(url, window.location.origin);
  console.log(urlObj);
  const files = await getFiles(url);
  reRenderLinks(files);
}

//  DynamicHTML += `<li><a href="${
//           url === "/" ? "" : url
//         }/${item}"> ${item}</a> <a href="${
//           url === "/" ? "" : url
//         }/${item}?preview"> 👁️</a> <a href="${
//           url === "/" ? "" : url
//         }/${item}?download"> ⬇️</a></li>`;

/* async function callWithLink(url) {
  console.log("button clicked");
  
  // Create URLSearchParams object
  const params = new URLSearchParams();
  params.append("preview", "true");
  params.append("download", "false");
  
  // Build URL with parameters
  const urlWithParams = `${url}?${params.toString()}`;
  console.log(urlWithParams);
  
  const files = await getFiles(urlWithParams);
  reRenderLinks(files);
} */

/*   async function callWithLink(url) {
  console.log("button clicked");
  
  // Parse existing URL
  const urlObj = new URL(url, window.location.origin);
  
  // Add or update parameters
  urlObj.searchParams.set("preview", "true");
  urlObj.searchParams.set("download", "false");
  
  console.log(urlObj.toString());
  
  const files = await getFiles(urlObj.toString());
  reRenderLinks(files);
} */
