package me.maybedev.resume.dto;

import java.util.List;

public record ResumeResponse(
	String siteName,
	String role,
	String headline,
	String location,
	String contactEmail,
	String version,
	String summary,
	List<ExperienceItem> experience,
	List<ProjectItem> projects,
	List<SkillGroup> skillGroups,
	List<String> strengths
) {
	public record ExperienceItem(
		String period,
		String title,
		String company,
		String description,
		List<String> highlights
	) {
	}

	public record ProjectItem(
		String name,
		String tag,
		String description,
		List<String> stack
	) {
	}

	public record SkillGroup(
		String title,
		List<String> items
	) {
	}
}
