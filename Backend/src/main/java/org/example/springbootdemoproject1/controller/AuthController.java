//package org.example.springbootdemoproject1.controller;
//
//import lombok.RequiredArgsConstructor;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.PostMapping;
//import org.springframework.web.bind.annotation.RequestBody;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RestController;
//
//@RestController
//@RequestMapping("/api/auth")
//@RequiredArgsConstructor
//public class AuthController {
//
//    @Autowired
//    private AuthenticationManager authenticationManager;
//    @Autowired
//    private JwtUtil jwtUtil;
//    @Autowired
//    private UserRepository userRepository;
//    @Autowired
//    private PasswordEncoder passwordEncoder;
//
//    // ── POST /api/auth/login ──────────────────────────────────────────────────
//    @PostMapping("/login")
//    public ResponseEntity<AuthDto.JwtResponse> login(@Valid @RequestBody AuthDto.LoginRequest request) {
//        System.out.println("LOGIN API HIT");
//        Authentication auth = authenticationManager.authenticate(
//                new UsernamePasswordAuthenticationToken(
//                        request.getUsername(), request.getPassword()));
//
//        UserDetails userDetails = (UserDetails) auth.getPrincipal();
//        String role  = userDetails.getAuthorities().iterator().next().getAuthority();
//        String token = jwtUtil.generateToken(userDetails.getUsername(), role);
//
//        return ResponseEntity.ok(new AuthDto.JwtResponse(token, userDetails.getUsername(), role));
//    }
//
//    // ── POST /api/auth/register ───────────────────────────────────────────────
//    @PostMapping("/register")
//    public ResponseEntity<AuthDto.ApiResponse> register(@Valid @RequestBody AuthDto.RegisterRequest request) {
//        if (userRepository.existsByUsername(request.getUsername())) {
//            return ResponseEntity
//                    .badRequest()
//                    .body(new AuthDto.ApiResponse(false, "Username already exists"));
//        }
//
//        User user = User.builder()
//                .username(request.getUsername())
//                .password(passwordEncoder.encode(request.getPassword()))
//                .role(request.getRole())          // e.g. "ROLE_ADMIN" or "ROLE_DOCTOR"
//                .build();
//        userRepository.save(user);
//
//        return ResponseEntity
//                .status(HttpStatus.CREATED)
//                .body(new AuthDto.ApiResponse(true, "User registered successfully"));
//    }
//
//}
