package com.fittrack.controller;

import com.fittrack.entity.Workout;
import com.fittrack.service.WorkoutService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/workouts")
public class WorkoutController {

    private final WorkoutService workoutService;

    public WorkoutController(WorkoutService workoutService) {
        this.workoutService = workoutService;
    }

    @GetMapping
    public List<Workout> getAllWorkouts(@RequestParam(required = false) Long userId) {
        if (userId != null) {
            return workoutService.getWorkoutsByUserId(userId);
        }
        return workoutService.getAllWorkouts();
    }

    @PostMapping
    public Workout createWorkout(@RequestBody Workout workout) {
        return workoutService.saveWorkout(workout);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Workout> updateWorkout(@PathVariable Long id, @RequestBody Workout workoutDetails) {
        return workoutService.getWorkoutById(id).map(workout -> {
            workout.setWorkoutType(workoutDetails.getWorkoutType());
            workout.setDuration(workoutDetails.getDuration());
            workout.setCaloriesBurned(workoutDetails.getCaloriesBurned());
            workout.setWorkoutDate(workoutDetails.getWorkoutDate());
            return ResponseEntity.ok(workoutService.saveWorkout(workout));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWorkout(@PathVariable Long id) {
        workoutService.deleteWorkout(id);
        return ResponseEntity.noContent().build();
    }
}
