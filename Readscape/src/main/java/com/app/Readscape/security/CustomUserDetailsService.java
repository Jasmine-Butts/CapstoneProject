package com.app.Readscape.security;
import com.app.Readscape.entity.Role;
import com.app.Readscape.entity.UserAccount;
import com.app.Readscape.entity.UserAccount.AccountStatus;
import com.app.Readscape.repo.UserRepo;
import com.app.Readscape.service.RoleService;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.springframework.stereotype.Service;

@Service 
public class CustomUserDetailsService implements UserDetailsService {
    
    private final UserRepo userRepo;
    private final RoleService roleService;

    public CustomUserDetailsService(UserRepo userRepo, RoleService roleService) {
        this.userRepo = userRepo;
        this.roleService = roleService;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {

        System.out.println("[USER DETAILS] Service reached");

        UserAccount user = userRepo.findByEmail(email).orElseThrow(() -> {
            System.out.println("[USER DETAILS] User not found");

            return new UsernameNotFoundException("User not found :( ");
        });

        System.out.println("[USER DETAILS] User Id: " + user.getId());
        System.out.println("[USER DETAILS] Status: " + user.getAccountStatus());

        System.out.println("[USER DETAILS] Retrieving role");
        Role role = roleService.getUserRole(user.getId());

        System.out.println("[USER DETAILS] Role: " + role);
        SimpleGrantedAuthority authority = new SimpleGrantedAuthority("ROLE_" + role.name());
        
        return org.springframework.security.core.userdetails.User.builder()
               .username(user.getEmail())
               .password(user.getPasswordHash())
               .authorities(authority)
               .disabled(user.getAccountStatus() != AccountStatus.ACTIVE)
               .build();
    } 
}

