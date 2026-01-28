import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use((config) => {
  if (import.meta.env.DEV) {
    // console.log("🌐 API Request:", config);
    // console.log("meta.env:", import.meta.env);
    console.log(
      `🌐 API Request: ${config.method?.toUpperCase()} ${config.url}`
    );
  }
  return config;
});

// Response interceptor
api.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    console.error("❌ API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface CreateSessionRequest {
  anonId?: string;
  meta?: {
    ua?: string;
    ip?: string;
  };
}

export interface CreateGameSessionRequest {
  sessionId: string;
  configId: string;
  gameId: string;
}

export interface UpdateGameSessionRequest {
  score?: number;
  level?: number;
  lines?: number;
  pieces?: number;
  status?: "active" | "paused" | "completed" | "abandoned";
}

export interface EndGameSessionRequest {
  endReason: "game_over" | "quit" | "time_limit" | "target_reached";
  finalBoard?: any[][];
}

export interface AddMoveRequest {
  piece: string;
  action: "rotate" | "move_left" | "move_right" | "soft_drop" | "hard_drop";
  position: { x: number; y: number };
  rotation: number;
}

export interface AddDecisionPointRequest {
  situation: string;
  choice: string;
  context: {
    currentScore: number;
    currentLevel: number;
    stackHeight: number;
    timeElapsed: number;
    [key: string]: any;
  };
}

class ApiService {
  // Session endpoints
  async createSession(data: CreateSessionRequest) {
    console.log("Creating session with data:", data);
    const response = await api.post<
      ApiResponse<{ sessionId: string; anonId: string }>
    >("/sessions", data);
    return response.data;
  }

  async getSession(sessionId: string) {
    const response = await api.get<ApiResponse<any>>(`/sessions/${sessionId}`);
    return response.data;
  }

  async updateSession(sessionId: string, data: any) {
    const response = await api.put<ApiResponse<any>>(
      `/sessions/${sessionId}`,
      data
    );
    return response.data;
  }

  // Game configuration endpoints
  async getGameConfigs() {
    const response = await api.get<ApiResponse<any[]>>("/configs");
    return response.data;
  }

  async getGameConfig(configId: string) {
    const response = await api.get<ApiResponse<any>>(`/configs/${configId}`);
    return response.data;
  }

  // Game session endpoints
  async createGameSession(data: CreateGameSessionRequest) {
    const response = await api.post<
      ApiResponse<{ gameSessionId: string; gameId: string }>
    >("/games", data);
    return response.data;
  }

  async updateGameSession(
    gameSessionId: string,
    data: UpdateGameSessionRequest
  ) {
    const response = await api.put<ApiResponse<any>>(
      `/games/${gameSessionId}`,
      data
    );
    return response.data;
  }

  async endGameSession(gameSessionId: string, data: EndGameSessionRequest) {
    const response = await api.post<ApiResponse<any>>(
      `/games/${gameSessionId}/end`,
      data
    );
    return response.data;
  }

  async addMove(gameSessionId: string, data: AddMoveRequest) {
    const response = await api.post<ApiResponse<any>>(
      `/games/${gameSessionId}/moves`,
      data
    );
    return response.data;
  }

  async addDecisionPoint(gameSessionId: string, data: AddDecisionPointRequest) {
    const response = await api.post<ApiResponse<any>>(
      `/games/${gameSessionId}/decisions`,
      data
    );
    return response.data;
  }

  // Statistics endpoints
  async getPlayerStats(sessionId: string) {
    const response = await api.get<ApiResponse<any>>(
      `/stats/player/${sessionId}`
    );
    return response.data;
  }

  async getLearningCurve(sessionId: string) {
    const response = await api.get<ApiResponse<any>>(
      `/stats/learning/${sessionId}`
    );
    return response.data;
  }

  async getResearchData(params?: {
    configId?: string;
    researchGroup?: string;
    startDate?: string;
    endDate?: string;
  }) {
    const response = await api.get<ApiResponse<any>>("/stats/research", {
      params,
    });
    return response.data;
  }
}

export const apiService = new ApiService();
