type EventHandler<T> = (data: T) => void;

class EventEmitter<Events extends Record<string, unknown>> {
  private handlers: Partial<{
    [K in keyof Events]: EventHandler<Events[K]>[];
  }> = {};

  on<K extends keyof Events>(event: K, handler: EventHandler<Events[K]>): void {
    if (!this.handlers[event]) {
      this.handlers[event] = [];
    }
    this.handlers[event]!.push(handler);
  }

  emit<K extends keyof Events>(event: K, data: Events[K]): void {
    const eventHandlers = this.handlers[event];
    if (eventHandlers) {
      eventHandlers.forEach(handler => handler(data));
    }
  }
}

// 이벤트 타입 정의
interface AppEvents {
  login: { userId: string; timestamp: Date };
  logout: { userId: string };
  error: { code: number; message: string };
}

const emitter = new EventEmitter<AppEvents>();

emitter.on("login", ({ userId, timestamp }) => {
  console.log(`${userId}님이 ${timestamp.toLocaleTimeString()}에 로그인했습니다.`);
});

emitter.on("error", ({ code, message }) => {
  console.error(`오류 ${code}: ${message}`);
});

emitter.emit("login", { userId: "minjun", timestamp: new Date() });
emitter.emit("error", { code: 404, message: "페이지를 찾을 수 없습니다." });
