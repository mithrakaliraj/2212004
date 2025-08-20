export function logRequest(method, url, status = 200, startTime) {
  const end = Date.now()
  const duration = startTime ? (end - startTime) : 0

  const logEntry = {
    logID: Math.random().toString(36).substring(2, 10),
    timestamp: new Date().toLocaleString(),
    method: method,
    url: url,
    status: status,
    responseTime: duration + "ms"
  }

  let logs = JSON.parse(localStorage.getItem("logs")) || []
  logs.push(logEntry)
  localStorage.setItem("logs", JSON.stringify(logs))

  return {
    logID: logEntry.logID,
    message: "log created successfully"
  }
}
