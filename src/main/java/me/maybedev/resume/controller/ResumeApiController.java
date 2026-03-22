package me.maybedev.resume.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import me.maybedev.resume.dto.ResumeResponse;
import me.maybedev.resume.service.ResumeService;

@RestController
@RequestMapping("/api")
public class ResumeApiController {

	private final ResumeService resumeService;

	public ResumeApiController(ResumeService resumeService) {
		this.resumeService = resumeService;
	}

	@GetMapping("/resume")
	public ResumeResponse getResume() {
		return resumeService.getResume();
	}
}
