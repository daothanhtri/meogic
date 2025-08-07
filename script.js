document.addEventListener("DOMContentLoaded", () => {
  const currentYearInput = document.getElementById("currentYearInput");
  const predictBtn = document.getElementById("predictBtn");
  const loadingMessageDiv = document.getElementById("loadingMessage");
  const nextYearResultDiv = document.getElementById("nextYearResult");
  const errorMessageDiv = document.getElementById("errorMessage");

  const funnyLoadingMessages = [
    "Đang vận hành quả cầu pha lê 'made-in-nhà-làm'...",
    "Máy tính đang đếm số, mong là nó không bị kẹt ngón chân...",
    "Đồ thị thời gian đang nhảy múa điệu flamenco...",
    "Các con số đang thì thầm bí mật cho tôi nghe...",
    "Tôi đang hỏi ý kiến Thần Thời Gian (ngài ấy đang ngủ gật)...",
    "Đợi chút nhé, tôi đang check lại lịch âm và lịch dương xem có trùng khớp không...",
    "Một phép màu nhỏ đang được chuẩn bị để năm tiếp theo của bạn thật... bất ngờ!",
    "Đang pha chế công thức 'Năm Tương Lai': thêm tí số, khuấy đều tí hi vọng...",
    "Hô biến! À quên, chưa tới lúc hô biến, đợi tí!",
    "Chỉ còn vài giây nữa, vũ trụ đang sắp xếp lại trật tự cho bạn!",
    "Đang tra cứu kho dữ liệu 'Tương Lai Bất Khả Thi'...",
    "Chắc chắn rồi, nhưng tôi phải kiểm tra xem có con số nào đang giấu mình không đã...",
    "Hãy kiên nhẫn, vận mệnh không vội vàng đâu!",
  ];

  let messageIntervalId;
  let messageIndex = 0;

  predictBtn.addEventListener("click", () => {
    const currentYear = parseInt(currentYearInput.value);

    // Reset display
    loadingMessageDiv.classList.add("hidden");
    nextYearResultDiv.classList.add("hidden");
    errorMessageDiv.classList.add("hidden");
    clearInterval(messageIntervalId); // Clear any existing interval

    // Basic validation
    if (isNaN(currentYear) || currentYear <= 0) {
      errorMessageDiv.textContent =
        "Ơ kìa! Năm phải là một con số nguyên dương chứ bạn ơi! Đừng đùa tôi nhé! 😠";
      errorMessageDiv.classList.remove("hidden");
      return;
    }

    // Disable button during prediction
    predictBtn.disabled = true;
    currentYearInput.disabled = true;

    // Show loading messages
    loadingMessageDiv.classList.remove("hidden");
    messageIndex = 0;
    loadingMessageDiv.textContent = funnyLoadingMessages[messageIndex]; // Show first message immediately

    messageIntervalId = setInterval(() => {
      messageIndex = (messageIndex + 1) % funnyLoadingMessages.length;
      loadingMessageDiv.textContent = funnyLoadingMessages[messageIndex];
    }, 1200); // Change message every 1.2 seconds

    // Simulate a "heavy" prediction process
    const predictionDuration = Math.random() * 3000 + 2000; // Random duration between 2 and 5 seconds

    setTimeout(() => {
      clearInterval(messageIntervalId); // Stop loading messages
      loadingMessageDiv.classList.add("hidden"); // Hide loading message

      const nextYear = currentYear + 1;
      nextYearResultDiv.innerHTML = `
                Tadaa! Dưới sức mạnh tính toán thần sầu, năm tiếp theo của bạn chính là...<br>
                <strong class="next-year">${nextYear}!</strong><br>
                Hãy sẵn sàng đón nhận những điều bất ngờ (hoặc không bất ngờ lắm) nhé! 😉
            `;
      nextYearResultDiv.classList.remove("hidden");

      // Re-enable button
      predictBtn.disabled = false;
      currentYearInput.disabled = false;
    }, predictionDuration);
  });
});
