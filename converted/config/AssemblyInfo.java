package config;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
}

@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface GeneratedByConverter {
}

@GeneratedByConverter
public class AssemblyInfo {

    public static final String NAME = "Your Assembly Name";
    public static final String VERSION = "11.31.0.43948";

    public static void main(String[] args) {
    }