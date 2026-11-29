package com.app.Readscape.service;

import com.app.Readscape.dto.auth.RegisterRequest;
import com.app.Readscape.entity.UserAccount;
import com.app.Readscape.entity.UserAccount.AccountStatus;
import com.app.Readscape.entity.Readers;
import com.app.Readscape.entity.Role;
import com.app.Readscape.repo.UserRepo;
import com.app.Readscape.repo.ReadersRepo;
import com.app.Readscape.dto.auth.AuthResponse;
import com.app.Readscape.dto.auth.LoginRequest;
import com.app.Readscape.security.JwtService;
import com.app.Readscape.service.RoleService;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.authentication.BadCredentialsException;
import  org.springframework.security.authentication.DisabledException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.http.HttpStatus;

import org.springframework.web.server.ResponseStatusException;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service 
public class AuthService {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final ReadersRepo readersRepo;
    private final JwtService jwtService;
    private final RoleService roleService;

    public AuthService(UserRepo userRepo, PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager, ReadersRepo readersRepo, JwtService jwtService, RoleService roleService) {
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.readersRepo = readersRepo;
        this.jwtService = jwtService;
        this.roleService = roleService;
    }

    @Transactional 
    public AuthResponse register(RegisterRequest request) {
        
        if (userRepo.existsByUsername((request.getUsername())) || userRepo.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Username or email already exists");
        }

        String encodedPassword = passwordEncoder.encode(request.getPasswordHash());

        UserAccount user = new UserAccount();

        user.setName(request.getName());
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPasswordHash(encodedPassword);
        user.setAccountStatus(AccountStatus.ACTIVE);

        userRepo.save(user);

        Readers reader = new Readers();

        reader.setUserAccount(user);
        reader.setProfileVisibility(Readers.ProfileVisibility.PUBLIC);
        
        readersRepo.save(reader);

        return new AuthResponse(null, user.getId(), user.getUsername(), user.getEmail(), Role.READER.name());
    }

    public AuthResponse login(LoginRequest request) {
       
        System.out.println("[AUTH] Login service reached");

        if (request.getEmail() == null || request.getEmail().isBlank() ||
            request.getPasswordHash() == null || request.getPasswordHash().isBlank()) {
            
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email and password are required.");
        }

        String email = request.getEmail().trim();


        // debugging
        UserAccount user = userRepo.findByEmail(email).orElseThrow(() -> {
            System.out.println("[AUTH] User not found");

            return new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password.");
        });

        System.out.println("[AUTH] User found: " + user.getId());
        System.out.println("[AUTH] Account status: " + user.getAccountStatus());

        boolean passwordMatches = user.getPasswordHash() != null && passwordEncoder.matches(
                request.getPasswordHash(), 
                user.getPasswordHash()
        );

        System.out.println("[AUTH] Password matches: " + passwordMatches);

        try {
            System.out.println("[AUTH] Starting authentication manager");

            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(
                email,
                request.getPasswordHash()
            ));

            System.out.println("[AUTH] Authentication successful");

        } catch (AuthenticationException exception) {

            System.out.println("[AUTH] Exception type: " + exception.getClass().getSimpleName());

            exception.printStackTrace();

            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        if (user.getAccountStatus() != AccountStatus.ACTIVE) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Unable to authenticate account.");
        }

        Role role = roleService.getUserRole(user.getId());

        String token = jwtService.generateToken(user.getId(), user.getEmail(), role);

        System.out.println("[AUTH] JWT generated successfully");

        return new AuthResponse(token, user.getId(), user.getUsername(), user.getEmail(), role.name());
    }
    
}
