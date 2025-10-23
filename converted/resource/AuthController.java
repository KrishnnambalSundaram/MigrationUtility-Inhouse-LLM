package resource;

import javax.inject.Inject;
import javax.ws.rs.POST;
import javax.ws.rs.Path;
import javax.ws.rs.core.Response;
import resource.dto.LoginRequest;
import resource.dto.LoginResponse;
import resource.services.AuthService;

@Path("api/auth")
public class AuthController {

    private final AuthService auth;

    @Inject
    public AuthController(AuthService auth) {
        this.auth = auth;
    }

    @POST
    @Path("login")
    public Response login(LoginRequest request) {
        LoginResponse res = auth.loginAsync(request.getEmail(), request.getPassword());
        if (res == null) {
            return Response.status(Response.Status.UNAUTHORIZED).build();
        }
        return Response.ok(res).build();
    }
}