package com.fittrack.controller;

import com.fittrack.entity.Goal;
import com.fittrack.service.GoalService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/goals")
public class GoalController {

    private final GoalService goalService;

    public GoalController(GoalService goalService) {
        this.goalService = goalService;
    }

    @GetMapping
    public List<Goal> getGoals(@RequestParam(required = false) Long userId) {
        if (userId != null) {
            return goalService.getGoalsByUserId(userId);
        }
        return List.of(); // Requires a userId parameter logically for safety, or implement findAll() if admin.
    }

    @PostMapping
    public Goal createGoal(@RequestBody Goal goal) {
        return goalService.saveGoal(goal);
    }
}
