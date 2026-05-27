//package org.example.springbootdemoproject1.dto;
//
//import jakarta.validation.constraints.NotBlank;
//import lombok.Data;
//
//public class AuthDto {
//
//    // ─── Login Request ────────────────────────────────────────────────────────────
//    @Data
//    public static class LoginRequest {
//        @NotBlank(message = "Username is required")
//        private String username;
//
//        @NotBlank(message = "Password is required")
//        private String password;
//    }
//
//    // ─── Register Request ─────────────────────────────────────────────────────
//    @Data
//    public static class RegisterRequest {
//        @NotBlank(message = "Username is required")
//        private String username;
//
//        @NotBlank(message = "Password is required")
//        private String password;
//
//        /** ROLE_ADMIN or ROLE_DOCTOR */
//        @NotBlank(message = "Role is required")
//        private String role;
//    }
//
//    // ─── JWT Response ─────────────────────────────────────────────────────────
//    @Data
//    public static class JwtResponse {
//        private String token;
//        private String tokenType = "Bearer";
//        private String username;
//        private String role;
//
//        public JwtResponse(String token, String username, String role) {
//            this.token    = token;
//            this.username = username;
//            this.role     = role;
//        }
//    }
//
//    // ─── Generic API Response ─────────────────────────────────────────────────
//    @Data
//    public static class ApiResponse {
//        private boolean success;
//        private String message;
//
//        public ApiResponse(boolean success, String message) {
//            this.success = success;
//            this.message = message;
//        }
//    }
//}
