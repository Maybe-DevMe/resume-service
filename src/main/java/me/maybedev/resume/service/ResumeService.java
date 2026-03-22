package me.maybedev.resume.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import me.maybedev.resume.dto.ResumeResponse;

@Service
public class ResumeService {

	@Value("${resume.site-name}")
	private String siteName;

	@Value("${resume.role}")
	private String role;

	@Value("${resume.version}")
	private String version;

	@Value("${resume.contact-email}")
	private String contactEmail;

	public ResumeResponse getResume() {
		return new ResumeResponse(
			siteName,
			role,
			"Backend-first builder who ships complete products",
			"Seoul, South Korea",
			contactEmail,
			version,
			"I build Spring-based services from API to deployment and keep the frontend simple, fast, and maintainable. "
				+ "The current UI is built with HTML, CSS, and JavaScript and is intentionally designed so each section can map to React components later.",
			List.of(
				new ResumeResponse.ExperienceItem(
					"2025 - Present",
					"Resume Service Builder",
					"Personal Product",
					"Designed and shipped a resume service using Spring Boot, Thymeleaf templates, and static JavaScript rendering.",
					List.of(
						"Split page rendering and data delivery using a dedicated resume API endpoint",
						"Built responsive UI with reusable section layout and card system",
						"Prepared a migration path from vanilla JavaScript rendering to React components"
					)
				),
				new ResumeResponse.ExperienceItem(
					"2024 - 2025",
					"Java Full-Stack Developer",
					"Side Projects",
					"Built MVP web services with a strong focus on simple architecture and reliable delivery.",
					List.of(
						"Implemented Spring MVC backends and frontend integration in one repository",
						"Improved maintainability with clear module boundaries and API-first contracts",
						"Managed project delivery from coding to production operations"
					)
				)
			),
			List.of(
				new ResumeResponse.ProjectItem(
					"Resume Landing",
					"Product / Branding",
					"A portfolio-oriented resume page that is controlled by API data rather than hardcoded markup.",
					List.of("Java", "Spring Boot", "Thymeleaf", "JavaScript", "CSS")
				),
				new ResumeResponse.ProjectItem(
					"Template-ready Frontend Structure",
					"Frontend Foundation",
					"Separated styles and scripts under static resources so a React app can replace only the rendering layer later.",
					List.of("HTML", "CSS", "JavaScript")
				),
				new ResumeResponse.ProjectItem(
					"Operations-ready Service",
					"Delivery / Ops",
					"Kept application configuration and endpoint contracts stable for long-term project operation.",
					List.of("Spring Actuator", "Maven", "Configuration Management")
				)
			),
			List.of(
				new ResumeResponse.SkillGroup(
					"Backend",
					List.of("Java", "Spring Boot", "Spring MVC", "REST API", "Thymeleaf")
				),
				new ResumeResponse.SkillGroup(
					"Frontend",
					List.of("JavaScript", "HTML", "CSS", "Responsive UI", "Component-oriented structure")
				),
				new ResumeResponse.SkillGroup(
					"Ops",
					List.of("Maven", "Actuator", "Logging", "Deployment workflow")
				)
			),
			List.of(
				"Prioritize architecture that supports both fast MVP and long-term extension",
				"Keep data contracts explicit so frontend frameworks can change with low risk",
				"Treat operation and maintenance as first-class responsibilities"
			)
		);
	}
}
