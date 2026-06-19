function logMessage(message: string): void {
  console.log(`[LOG] ${message}`);
  // return 없음, 또는 return; 만 가능
}

function printSeparator(): void {
  console.log("─".repeat(40));
}

logMessage("서버 시작");
printSeparator();
logMessage("요청 수신");
