interface ApiSuccess<T> {
  status: "success";
  data: T;
  timestamp: number;
}

interface ApiError {
  status: "error";
  errorCode: string;
  message: string;
}

type ApiResponse<T> = ApiSuccess<T> | ApiError;

interface UserData {
  id: number;
  name: string;
  email: string;
}

function handleUserResponse(response: ApiResponse<UserData>): void {
  if (response.status === "success") {
    // response는 ApiSuccess<UserData>입니다
    const user = response.data;   // UserData 타입
    console.log(`사용자 로드 성공: ${user.name} (${user.email})`);
    console.log(`응답 시각: ${new Date(response.timestamp).toLocaleString()}`);
  } else {
    // response는 ApiError입니다
    console.error(`오류 [${response.errorCode}]: ${response.message}`);
  }
}

// 성공 응답 예시
const successResponse: ApiResponse<UserData> = {
  status: "success",
  data: { id: 1, name: "이민준", email: "minjun@example.com" },
  timestamp: Date.now(),
};

// 실패 응답 예시
const errorResponse: ApiResponse<UserData> = {
  status: "error",
  errorCode: "USER_NOT_FOUND",
  message: "해당 사용자를 찾을 수 없습니다.",
};

handleUserResponse(successResponse);
handleUserResponse(errorResponse);
