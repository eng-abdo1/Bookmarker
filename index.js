// عناصر الـ DOM
let siteNameInput = document.getElementById("bookmarkName");
let siteURLInput = document.getElementById("bookmarkURL");
let submitBtn = document.getElementById("submitBtn");
let tableContent = document.getElementById("tableContent");
let boxInfo = document.querySelector(".box-info");
let closeBtn = document.getElementById("closeBtn");

// Array لتخزين المواقع
let bookmarks = [];

// Load bookmarks من localStorage
if (localStorage.getItem("bookmarks")) {
  bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
  displayBookmarks();
}

// Event: إضافة Bookmark
submitBtn.addEventListener("click", function () {
  if (validateInputs()) {
    let bookmark = {
      name: siteNameInput.value.trim(),
      url: siteURLInput.value.trim(),
    };
    bookmarks.push(bookmark);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    displayBookmarks();
    clearInputs();
  } else {
    boxInfo.classList.remove("d-none");
  }
});

// Event: إغلاق رسالة التحذير
closeBtn.addEventListener("click", function () {
  boxInfo.classList.add("d-none");
});

// دالة عرض Bookmarks
function displayBookmarks() {
  let content = "";
  for (let i = 0; i < bookmarks.length; i++) {
    content += `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmarks[i].name}</td>
        <td>
          <a href="${bookmarks[i].url}" target="_blank" class="btn btn-success">
            <i class="fa-solid fa-eye"></i> Visit
          </a>
        </td>
        <td>
          <button onclick="deleteBookmark(${i})" class="btn btn-danger">
            <i class="fa-solid fa-trash"></i> Delete
          </button>
        </td>
      </tr>
    `;
  }
  tableContent.innerHTML = content;
}

// دالة حذف Bookmark
function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}

// دالة مسح الـ inputs
function clearInputs() {
  siteNameInput.value = "";
  siteURLInput.value = "";
}

// دالة Validate
function validateInputs() {
  let nameRegex = /^.{3,}$/; // على الأقل 3 حروف
  let urlRegex = /^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})([\/\w .-]*)*\/?$/i;

  let validName = nameRegex.test(siteNameInput.value.trim());
  let validURL = urlRegex.test(siteURLInput.value.trim());

  return validName && validURL;
}
