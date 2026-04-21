import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Easing,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View
} from "react-native";

import { defaultCategories, mockTasks } from "./src/data/mockTasks";
import { enrichTasks } from "./src/lib/scoring";
import { getTheme } from "./src/theme";
import { TabKey, Task, TaskEffort, TaskPriority, TaskStatus } from "./src/types";

const tabs: TabKey[] = ["Today", "Backlog", "Focus", "Plan", "You"];

type AddTaskDraft = {
  title: string;
  category: string;
  priority: TaskPriority;
  effort?: TaskEffort;
  deadline: string;
};

type SignUpDraft = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type ResetPasswordDraft = {
  email: string;
  password: string;
  confirmPassword: string;
};

type OnboardingStep =
  | "welcome"
  | "signup-name"
  | "signup-email"
  | "signup-password"
  | "signup-verify"
  | "login"
  | "forgot-password-email"
  | "forgot-password-sent"
  | "forgot-password-new"
  | "forgot-password-success";

const onboardingStepOrder: Record<OnboardingStep, number> = {
  welcome: 0,
  "signup-name": 1,
  "signup-email": 2,
  "signup-password": 3,
  "signup-verify": 4,
  login: 1,
  "forgot-password-email": 2,
  "forgot-password-sent": 3,
  "forgot-password-new": 4,
  "forgot-password-success": 5
};

const supportiveLines = [
  "A calm plan beats a perfect plan.",
  "You do not need to do everything. Just choose what matters now.",
  "A small, clear next step is enough for today."
];

function formatDeadline(deadline?: string) {
  if (!deadline) {
    return "No deadline";
  }

  const date = new Date(deadline);
  if (Number.isNaN(date.getTime())) {
    return deadline;
  }

  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function priorityColor(priority: TaskPriority, theme: ReturnType<typeof getTheme>) {
  if (priority === "high") {
    return theme.highPriority;
  }

  if (priority === "medium") {
    return theme.mediumPriority;
  }

  return theme.lowPriority;
}

function TaskCard({
  task,
  theme,
  onStatusChange,
  compact = false
}: {
  task: Task;
  theme: ReturnType<typeof getTheme>;
  onStatusChange: (task: Task, status: TaskStatus) => void;
  compact?: boolean;
}) {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.surfaceStrong,
          borderColor: theme.border,
          padding: compact ? 14 : 16
        }
      ]}
    >
      <View style={styles.taskHeader}>
        <View style={[styles.priorityDot, { backgroundColor: priorityColor(task.priority, theme) }]} />
        <View style={styles.taskTitleWrap}>
          <Text style={[styles.taskTitle, { color: theme.text }]}>{task.title}</Text>
          <Text style={[styles.taskMeta, { color: theme.textMuted }]}>
            {task.category} · {task.priority} priority
          </Text>
        </View>
      </View>

      {!compact && task.description ? (
        <Text style={[styles.taskDescription, { color: theme.textMuted }]}>{task.description}</Text>
      ) : null}

      <View style={styles.taskFooter}>
        <Text style={[styles.deadline, { color: theme.textMuted }]}>{formatDeadline(task.deadline)}</Text>
        {task.effort ? (
          <View style={[styles.effortPill, { backgroundColor: theme.accentMuted }]}>
            <Text style={[styles.effortText, { color: theme.accent }]}>{task.effort} min</Text>
          </View>
        ) : null}
      </View>

      {task.aiReason ? (
        <View style={[styles.reasonBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.reasonLabel, { color: theme.accent }]}>Why this is showing up</Text>
          <Text style={[styles.reasonText, { color: theme.textMuted }]}>{task.aiReason}</Text>
        </View>
      ) : null}

      <View style={styles.taskActions}>
        {task.status !== "today" ? (
          <ActionChip
            label="Move to Today"
            theme={theme}
            onPress={() => onStatusChange(task, "today")}
          />
        ) : null}
        {task.status !== "focus" ? (
          <ActionChip label="Focus" theme={theme} onPress={() => onStatusChange(task, "focus")} />
        ) : null}
        {task.status !== "backlog" ? (
          <ActionChip
            label="Backlog"
            theme={theme}
            onPress={() => onStatusChange(task, "backlog")}
          />
        ) : null}
        {task.status !== "completed" ? (
          <ActionChip label="Done" theme={theme} onPress={() => onStatusChange(task, "completed")} />
        ) : null}
      </View>
    </View>
  );
}

function ActionChip({
  label,
  theme,
  onPress
}: {
  label: string;
  theme: ReturnType<typeof getTheme>;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.actionChip, { backgroundColor: theme.surface, borderColor: theme.border }]}
      onPress={onPress}
    >
      <Text style={[styles.actionChipText, { color: theme.text }]}>{label}</Text>
    </Pressable>
  );
}

function Section({
  title,
  subtitle,
  children,
  theme
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  theme: ReturnType<typeof getTheme>;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{title}</Text>
        {subtitle ? <Text style={[styles.sectionSubtitle, { color: theme.textMuted }]}>{subtitle}</Text> : null}
      </View>
      {children}
    </View>
  );
}

function EmptyState({
  title,
  body,
  theme
}: {
  title: string;
  body: string;
  theme: ReturnType<typeof getTheme>;
}) {
  return (
    <View style={[styles.emptyState, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Text style={[styles.emptyTitle, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.emptyBody, { color: theme.textMuted }]}>{body}</Text>
    </View>
  );
}

function AppleBrandMark() {
  return <Text style={styles.appleBrandMark}></Text>;
}

function GoogleBrandMark() {
  return (
    <View style={styles.googleBrandMark}>
      <Text style={styles.googleBrandBlue}>G</Text>
      <View style={styles.googleBrandDotRed} />
      <View style={styles.googleBrandDotYellow} />
      <View style={styles.googleBrandDotGreen} />
    </View>
  );
}

function AnimatedTaglineLine({
  text,
  progress,
  align = "left"
}: {
  text: string;
  progress: Animated.Value;
  align?: "left" | "right";
}) {
  const characters = text.split("");
  const lastIndex = characters.length - 1;

  return (
    <View style={[styles.animatedLineRow, align === "right" ? styles.animatedLineRowRight : null]}>
      {characters.map((character, index) => {
        const reverseIndex = lastIndex - index;
        const animatedColor = progress.interpolate({
          inputRange: [reverseIndex - 0.2, reverseIndex, reverseIndex + 0.35],
          outputRange: ["rgba(17,17,17,0)", "#9edcf1", "#111111"],
          extrapolate: "clamp"
        });

        const animatedOpacity = progress.interpolate({
          inputRange: [reverseIndex - 0.2, reverseIndex, reverseIndex + 0.35],
          outputRange: [0, 1, 1],
          extrapolate: "clamp"
        });

        const animatedTranslateX = progress.interpolate({
          inputRange: [reverseIndex - 0.2, reverseIndex, reverseIndex + 0.35],
          outputRange: [18, 0, 0],
          extrapolate: "clamp"
        });

        return (
          <Animated.Text
            key={`${character}-${index}`}
            style={[
              styles.authWelcomeTitleAnimated,
              {
                color: animatedColor,
                opacity: animatedOpacity,
                transform: [{ translateX: animatedTranslateX }]
              }
            ]}
          >
            {character === " " ? "\u00A0" : character}
          </Animated.Text>
        );
      })}
    </View>
  );
}

export default function App() {
  const colorScheme = useColorScheme();
  const theme = getTheme(colorScheme);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>("welcome");
  const [activeTab, setActiveTab] = useState<TabKey>("Today");
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [showAddModal, setShowAddModal] = useState(false);
  const [signUpDraft, setSignUpDraft] = useState<SignUpDraft>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [resetPasswordDraft, setResetPasswordDraft] = useState<ResetPasswordDraft>({
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [signUpError, setSignUpError] = useState("");
  const [signUpMessage, setSignUpMessage] = useState("");
  const [draft, setDraft] = useState<AddTaskDraft>({
    title: "",
    category: "General",
    priority: "medium",
    deadline: ""
  });
  const welcomeHeaderTranslateY = useRef(new Animated.Value(34)).current;
  const welcomeHeaderOpacity = useRef(new Animated.Value(0)).current;
  const welcomeActionsTranslateY = useRef(new Animated.Value(48)).current;
  const welcomeActionsOpacity = useRef(new Animated.Value(0)).current;
  const onboardingTranslateX = useRef(new Animated.Value(0)).current;
  const onboardingOpacity = useRef(new Animated.Value(1)).current;
  const taglineScanProgress = useRef(new Animated.Value(0)).current;

  const activeTasks = useMemo(
    () => tasks.filter((task) => task.status !== "completed").sort((a, b) => (b.aiScore ?? 0) - (a.aiScore ?? 0)),
    [tasks]
  );

  const todayTasks = activeTasks.filter((task) => task.status === "today").slice(0, 3);
  const backlogTasks = activeTasks.filter((task) => task.status === "backlog" || task.status === "planned");
  const quickWins = activeTasks.filter((task) => task.effort && task.effort <= 15).slice(0, 3);
  const dueSoon = activeTasks.filter((task) => Boolean(task.deadline)).slice(0, 4);
  const carryover = activeTasks.filter((task) => task.aiReason?.includes("overdue")).slice(0, 2);
  const focusTask = activeTasks.find((task) => task.status === "focus") ?? todayTasks[0] ?? activeTasks[0];
  const completedCount = tasks.filter((task) => task.status === "completed").length;

  useEffect(() => {
    if (hasCompletedOnboarding || onboardingStep !== "welcome") {
      return;
    }

    welcomeHeaderTranslateY.setValue(34);
    welcomeHeaderOpacity.setValue(0);
    welcomeActionsTranslateY.setValue(48);
    welcomeActionsOpacity.setValue(0);

    Animated.stagger(110, [
      Animated.parallel([
        Animated.timing(welcomeHeaderTranslateY, {
          toValue: 0,
          duration: 520,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true
        }),
        Animated.timing(welcomeHeaderOpacity, {
          toValue: 1,
          duration: 420,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true
        })
      ]),
      Animated.parallel([
        Animated.timing(welcomeActionsTranslateY, {
          toValue: 0,
          duration: 560,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true
        }),
        Animated.timing(welcomeActionsOpacity, {
          toValue: 1,
          duration: 440,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true
        })
      ])
    ]).start();
  }, [
    hasCompletedOnboarding,
    onboardingStep,
    welcomeActionsOpacity,
    welcomeActionsTranslateY,
    welcomeHeaderOpacity,
    welcomeHeaderTranslateY
  ]);

  useEffect(() => {
    if (hasCompletedOnboarding || onboardingStep !== "welcome") {
      return;
    }

    taglineScanProgress.setValue(0);
    const animation = Animated.timing(taglineScanProgress, {
      toValue: Math.max('" Reclaim your focus,'.length - 1, "Own your day \"".length - 1),
      duration: 2000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false
    });

    animation.start();

    return () => {
      animation.stop();
    };
  }, [hasCompletedOnboarding, onboardingStep, taglineScanProgress]);

  function goToOnboardingStep(nextStep: OnboardingStep) {
    if (nextStep === onboardingStep) {
      return;
    }

    const direction = onboardingStepOrder[nextStep] >= onboardingStepOrder[onboardingStep] ? 1 : -1;

    Animated.parallel([
      Animated.timing(onboardingTranslateX, {
        toValue: direction > 0 ? -28 : 28,
        duration: 180,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true
      }),
      Animated.timing(onboardingOpacity, {
        toValue: 0,
        duration: 140,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true
      })
    ]).start(() => {
      setOnboardingStep(nextStep);
      onboardingTranslateX.setValue(direction > 0 ? 28 : -28);
      onboardingOpacity.setValue(0);

      Animated.parallel([
        Animated.timing(onboardingTranslateX, {
          toValue: 0,
          duration: 260,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true
        }),
        Animated.timing(onboardingOpacity, {
          toValue: 1,
          duration: 220,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true
        })
      ]).start();
    });
  }

  function updateTaskStatus(task: Task, status: TaskStatus) {
    setTasks((current) =>
      enrichTasks(
        current.map((item) => {
          if (item.id !== task.id) {
            return item;
          }

          return {
            ...item,
            status
          };
        })
      )
    );
  }

  function createTask() {
    if (!draft.title.trim()) {
      return;
    }

    const nextTask: Task = {
      id: String(Date.now()),
      title: draft.title.trim(),
      category: draft.category,
      priority: draft.priority,
      status: "backlog",
      effort: draft.effort,
      deadline: draft.deadline.trim() || undefined,
      deferredCount: 0,
      createdAt: new Date().toISOString()
    };

    setTasks((current) => enrichTasks([nextTask, ...current]));
    setDraft({
      title: "",
      category: "General",
      priority: "medium",
      deadline: ""
    });
    setShowAddModal(false);
    setActiveTab("Backlog");
  }

  function updateSignUpField(field: keyof SignUpDraft, value: string) {
    setSignUpDraft((current) => ({
      ...current,
      [field]: value
    }));
    setSignUpError("");
    setSignUpMessage("");
  }

  function updateResetPasswordField(field: keyof ResetPasswordDraft, value: string) {
    setResetPasswordDraft((current) => ({
      ...current,
      [field]: value
    }));
    setSignUpError("");
    setSignUpMessage("");
  }

  function submitManualSignUp() {
    const trimmedFirstName = signUpDraft.firstName.trim();
    const trimmedLastName = signUpDraft.lastName.trim();
    const trimmedEmail = signUpDraft.email.trim().toLowerCase();

    if (!trimmedFirstName || !trimmedLastName || !trimmedEmail || !signUpDraft.password || !signUpDraft.confirmPassword) {
      setSignUpError("Please fill in every field before creating your account.");
      return;
    }

    if (!trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
      setSignUpError("Please enter a valid email address.");
      return;
    }

    if (signUpDraft.password.length < 8) {
      setSignUpError("Use at least 8 characters for your password.");
      return;
    }

    if (signUpDraft.password !== signUpDraft.confirmPassword) {
      setSignUpError("Passwords do not match yet.");
      return;
    }

    setSignUpMessage("Welcome to Tasky");
    goToOnboardingStep("signup-verify");
  }

  function continueWithProvider(provider: "apple" | "google") {
    const providerName = provider === "apple" ? "Apple" : "Google";

    setSignUpError("");
    setSignUpMessage(
      provider === "apple"
        ? `${providerName} sign in UI is ready. The real Face ID / passcode flow still needs native Apple authentication setup.`
        : `${providerName} sign in UI is ready. The real Google verification flow still needs OAuth client configuration.`
    );
  }

  function submitLogin() {
    const trimmedEmail = signUpDraft.email.trim().toLowerCase();

    if (!trimmedEmail || !signUpDraft.password) {
      setSignUpError("Please enter your email and password.");
      return;
    }

    if (!trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
      setSignUpError("Please enter a valid email address.");
      return;
    }

    setSignUpMessage("Welcome back. Opening your workspace now.");
    setHasCompletedOnboarding(true);
  }

  function submitForgotPasswordEmail() {
    const trimmedEmail = resetPasswordDraft.email.trim().toLowerCase();

    if (!trimmedEmail || !trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
      setSignUpError("Please enter a valid email address.");
      return;
    }

    setSignUpError("");
    setSignUpMessage(`Reset email prepared for ${trimmedEmail}`);
    goToOnboardingStep("forgot-password-sent");
  }

  function submitNewPassword() {
    if (!resetPasswordDraft.password || !resetPasswordDraft.confirmPassword) {
      setSignUpError("Please enter and confirm your new password.");
      return;
    }

    if (resetPasswordDraft.password.length < 8) {
      setSignUpError("Use at least 8 characters for your new password.");
      return;
    }

    if (resetPasswordDraft.password !== resetPasswordDraft.confirmPassword) {
      setSignUpError("New passwords do not match yet.");
      return;
    }

    setSignUpDraft((current) => ({
      ...current,
      email: resetPasswordDraft.email.trim().toLowerCase() || current.email,
      password: resetPasswordDraft.password,
      confirmPassword: resetPasswordDraft.confirmPassword
    }));
    setSignUpError("");
    setSignUpMessage("New password set");
    goToOnboardingStep("forgot-password-success");
  }

  function renderOnboarding() {
    if (onboardingStep === "login") {
      return (
        <SafeAreaView style={styles.authScreen}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.safeArea}
          >
            <ScrollView contentContainerStyle={styles.authFlowScrollContent} showsVerticalScrollIndicator={false}>
              <Animated.View
                style={[
                  styles.authFlowPage,
                  {
                    opacity: onboardingOpacity,
                    transform: [{ translateX: onboardingTranslateX }]
                  }
                ]}
              >
                <Pressable style={styles.authBackLink} onPress={() => goToOnboardingStep("welcome")}>
                  <Text style={styles.authBackLinkText}>Back</Text>
                </Pressable>

                <View style={styles.authFlowHeader}>
                  <Text style={styles.authStepLabel}>Welcome back</Text>
                  <Text style={styles.authFlowTitle}>Log in to Tasky</Text>
                  <Text style={styles.authFlowBody}>
                    Continue with your email and password to get back to your tasks.
                  </Text>
                </View>

                <View style={styles.authFieldsStack}>
                  <TextInput
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                    placeholder="Email address"
                    placeholderTextColor="#8f8379"
                    style={[styles.input, styles.authInput, { color: theme.text }]}
                    value={signUpDraft.email}
                    onChangeText={(value) => updateSignUpField("email", value)}
                  />

                  <TextInput
                    autoCapitalize="none"
                    placeholder="Password"
                    placeholderTextColor="#8f8379"
                    secureTextEntry
                    style={[styles.input, styles.authInput, { color: theme.text }]}
                    value={signUpDraft.password}
                    onChangeText={(value) => updateSignUpField("password", value)}
                  />
                </View>

                <Pressable
                  style={styles.forgotPasswordLinkWrap}
                  onPress={() => {
                    setSignUpError("");
                    setSignUpMessage("");
                    setResetPasswordDraft((current) => ({
                      ...current,
                      email: signUpDraft.email
                    }));
                    goToOnboardingStep("forgot-password-email");
                  }}
                >
                  <Text style={styles.forgotPasswordLink}>Forgot Password?</Text>
                </Pressable>

                {signUpError ? <Text style={styles.authFormError}>{signUpError}</Text> : null}

                <Pressable style={styles.authEmailButton} onPress={submitLogin}>
                  <Text style={styles.authEmailButtonText}>Log in</Text>
                </Pressable>
              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      );
    }

    if (onboardingStep === "forgot-password-email") {
      return (
        <SafeAreaView style={styles.authScreen}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.safeArea}
          >
            <ScrollView contentContainerStyle={styles.authFlowScrollContent} showsVerticalScrollIndicator={false}>
              <Animated.View
                style={[
                  styles.authFlowPage,
                  {
                    opacity: onboardingOpacity,
                    transform: [{ translateX: onboardingTranslateX }]
                  }
                ]}
              >
                <Pressable style={styles.authBackLink} onPress={() => goToOnboardingStep("login")}>
                  <Text style={styles.authBackLinkText}>Back</Text>
                </Pressable>

                <View style={styles.authFlowHeader}>
                  <Text style={styles.authStepLabel}>Reset password</Text>
                  <Text style={styles.authFlowTitle}>Forgot your password?</Text>
                  <Text style={styles.authFlowBody}>
                    Enter your email and we’ll send you a password reset email.
                  </Text>
                </View>

                <View style={styles.authFieldsStack}>
                  <TextInput
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                    placeholder="Email address"
                    placeholderTextColor="#8f8379"
                    style={[styles.input, styles.authInput, { color: theme.text }]}
                    value={resetPasswordDraft.email}
                    onChangeText={(value) => updateResetPasswordField("email", value)}
                  />
                </View>

                {signUpError ? <Text style={styles.authFormError}>{signUpError}</Text> : null}

                <Pressable style={styles.authEmailButton} onPress={submitForgotPasswordEmail}>
                  <Text style={styles.authEmailButtonText}>Send reset email</Text>
                </Pressable>
              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      );
    }

    if (onboardingStep === "forgot-password-sent") {
      return (
        <SafeAreaView style={styles.authScreen}>
          <Animated.View
            style={[
              styles.authVerificationPage,
              {
                opacity: onboardingOpacity,
                transform: [{ translateX: onboardingTranslateX }]
              }
            ]}
          >
            <Text style={styles.authStepLabel}>Reset password</Text>
            <Text style={styles.authVerificationTitle}>Password reset email sent</Text>
            <Text style={styles.authVerificationBody}>
              We sent reset instructions to `{resetPasswordDraft.email.trim().toLowerCase()}`.
            </Text>
            <Text style={styles.authValidityNote}>Reset password button valid for 15 minutes.</Text>
            <Pressable style={styles.authEmailButton} onPress={() => goToOnboardingStep("forgot-password-new")}>
              <Text style={styles.authEmailButtonText}>Reset password</Text>
            </Pressable>
          </Animated.View>
        </SafeAreaView>
      );
    }

    if (onboardingStep === "forgot-password-new") {
      return (
        <SafeAreaView style={styles.authScreen}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.safeArea}
          >
            <ScrollView contentContainerStyle={styles.authFlowScrollContent} showsVerticalScrollIndicator={false}>
              <Animated.View
                style={[
                  styles.authFlowPage,
                  {
                    opacity: onboardingOpacity,
                    transform: [{ translateX: onboardingTranslateX }]
                  }
                ]}
              >
                <Pressable style={styles.authBackLink} onPress={() => goToOnboardingStep("forgot-password-sent")}>
                  <Text style={styles.authBackLinkText}>Back</Text>
                </Pressable>

                <View style={styles.authFlowHeader}>
                  <Text style={styles.authStepLabel}>Reset password</Text>
                  <Text style={styles.authFlowTitle}>Create a new password</Text>
                  <Text style={styles.authFlowBody}>
                    Choose a new password for your account and confirm it below.
                  </Text>
                </View>

                <View style={styles.authFieldsStack}>
                  <TextInput
                    autoCapitalize="none"
                    placeholder="New password"
                    placeholderTextColor="#8f8379"
                    secureTextEntry
                    style={[styles.input, styles.authInput, { color: theme.text }]}
                    value={resetPasswordDraft.password}
                    onChangeText={(value) => updateResetPasswordField("password", value)}
                  />
                  <TextInput
                    autoCapitalize="none"
                    placeholder="Confirm new password"
                    placeholderTextColor="#8f8379"
                    secureTextEntry
                    style={[styles.input, styles.authInput, { color: theme.text }]}
                    value={resetPasswordDraft.confirmPassword}
                    onChangeText={(value) => updateResetPasswordField("confirmPassword", value)}
                  />
                </View>

                {signUpError ? <Text style={styles.authFormError}>{signUpError}</Text> : null}

                <Pressable style={styles.authEmailButton} onPress={submitNewPassword}>
                  <Text style={styles.authEmailButtonText}>Set new password</Text>
                </Pressable>
              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      );
    }

    if (onboardingStep === "forgot-password-success") {
      return (
        <SafeAreaView style={styles.authScreen}>
          <Animated.View
            style={[
              styles.authVerificationPage,
              {
                opacity: onboardingOpacity,
                transform: [{ translateX: onboardingTranslateX }]
              }
            ]}
          >
            <Text style={styles.authStepLabel}>Reset complete</Text>
            <Text style={styles.authVerificationTitle}>New password set</Text>
            <Text style={styles.authVerificationBody}>
              Your new password is ready. Head back to the app and log in with it.
            </Text>
            <Pressable
              style={styles.authEmailButton}
              onPress={() => {
                setSignUpDraft((current) => ({
                  ...current,
                  email: resetPasswordDraft.email.trim().toLowerCase(),
                  password: "",
                  confirmPassword: ""
                }));
                goToOnboardingStep("login");
              }}
            >
              <Text style={styles.authEmailButtonText}>Go to app</Text>
            </Pressable>
          </Animated.View>
        </SafeAreaView>
      );
    }

    if (onboardingStep === "signup-name") {
      return (
        <SafeAreaView style={styles.authScreen}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.safeArea}
          >
            <ScrollView contentContainerStyle={styles.authFlowScrollContent} showsVerticalScrollIndicator={false}>
              <Animated.View
                style={[
                  styles.authFlowPage,
                  {
                    opacity: onboardingOpacity,
                    transform: [{ translateX: onboardingTranslateX }]
                  }
                ]}
              >
                <Pressable style={styles.authBackLink} onPress={() => goToOnboardingStep("welcome")}>
                  <Text style={styles.authBackLinkText}>Back</Text>
                </Pressable>

                <View style={styles.authFlowHeader}>
                  <Text style={styles.authStepLabel}>Sign up</Text>
                  <Text style={styles.authFlowTitle}>What should we call you?</Text>
                  <Text style={styles.authFlowBody}>Enter your first and last name to start your Tasky account.</Text>
                </View>

                <View style={styles.authFieldsStack}>
                  <TextInput
                    autoCapitalize="words"
                    placeholder="First name"
                    placeholderTextColor="#8f8379"
                    style={[styles.input, styles.authInput, { color: theme.text }]}
                    value={signUpDraft.firstName}
                    onChangeText={(value) => updateSignUpField("firstName", value)}
                  />
                  <TextInput
                    autoCapitalize="words"
                    placeholder="Last name"
                    placeholderTextColor="#8f8379"
                    style={[styles.input, styles.authInput, { color: theme.text }]}
                    value={signUpDraft.lastName}
                    onChangeText={(value) => updateSignUpField("lastName", value)}
                  />
                </View>

                {signUpError ? <Text style={styles.authFormError}>{signUpError}</Text> : null}

                <Pressable
                  style={styles.authEmailButton}
                  onPress={() => {
                    if (!signUpDraft.firstName.trim() || !signUpDraft.lastName.trim()) {
                      setSignUpError("Please enter both your first and last name.");
                      return;
                    }

                    setSignUpError("");
                    goToOnboardingStep("signup-email");
                  }}
                >
                  <Text style={styles.authEmailButtonText}>Next</Text>
                </Pressable>
              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      );
    }

    if (onboardingStep === "signup-email") {
      return (
        <SafeAreaView style={styles.authScreen}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.safeArea}
          >
            <ScrollView contentContainerStyle={styles.authFlowScrollContent} showsVerticalScrollIndicator={false}>
              <Animated.View
                style={[
                  styles.authFlowPage,
                  {
                    opacity: onboardingOpacity,
                    transform: [{ translateX: onboardingTranslateX }]
                  }
                ]}
              >
                <Pressable style={styles.authBackLink} onPress={() => goToOnboardingStep("signup-name")}>
                  <Text style={styles.authBackLinkText}>Back</Text>
                </Pressable>

                <View style={styles.authFlowHeader}>
                  <Text style={styles.authStepLabel}>Sign up</Text>
                  <Text style={styles.authFlowTitle}>What email should we use?</Text>
                  <Text style={styles.authFlowBody}>
                    We’ll use this email for sign in and account verification.
                  </Text>
                </View>

                <View style={styles.authFieldsStack}>
                  <TextInput
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                    placeholder="Email address"
                    placeholderTextColor="#8f8379"
                    style={[styles.input, styles.authInput, { color: theme.text }]}
                    value={signUpDraft.email}
                    onChangeText={(value) => updateSignUpField("email", value)}
                  />
                </View>

                {signUpError ? <Text style={styles.authFormError}>{signUpError}</Text> : null}

                <Pressable
                  style={styles.authEmailButton}
                  onPress={() => {
                    const trimmedEmail = signUpDraft.email.trim().toLowerCase();

                    if (!trimmedEmail || !trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
                      setSignUpError("Please enter a valid email address.");
                      return;
                    }

                    setSignUpError("");
                    goToOnboardingStep("signup-password");
                  }}
                >
                  <Text style={styles.authEmailButtonText}>Next</Text>
                </Pressable>
              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      );
    }

    if (onboardingStep === "signup-password") {
      return (
        <SafeAreaView style={styles.authScreen}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={styles.safeArea}
          >
            <ScrollView contentContainerStyle={styles.authFlowScrollContent} showsVerticalScrollIndicator={false}>
              <Animated.View
                style={[
                  styles.authFlowPage,
                  {
                    opacity: onboardingOpacity,
                    transform: [{ translateX: onboardingTranslateX }]
                  }
                ]}
              >
                <Pressable style={styles.authBackLink} onPress={() => goToOnboardingStep("signup-email")}>
                  <Text style={styles.authBackLinkText}>Back</Text>
                </Pressable>

                <View style={styles.authFlowHeader}>
                  <Text style={styles.authStepLabel}>Sign up</Text>
                  <Text style={styles.authFlowTitle}>Secure your account</Text>
                  <Text style={styles.authFlowBody}>
                    Create a password and confirm it before we send your verification email.
                  </Text>
                </View>

                <View style={styles.authFieldsStack}>
                  <TextInput
                    autoCapitalize="none"
                    placeholder="New password"
                    placeholderTextColor="#8f8379"
                    secureTextEntry
                    style={[styles.input, styles.authInput, { color: theme.text }]}
                    value={signUpDraft.password}
                    onChangeText={(value) => updateSignUpField("password", value)}
                  />
                  <TextInput
                    autoCapitalize="none"
                    placeholder="Confirm password"
                    placeholderTextColor="#8f8379"
                    secureTextEntry
                    style={[styles.input, styles.authInput, { color: theme.text }]}
                    value={signUpDraft.confirmPassword}
                    onChangeText={(value) => updateSignUpField("confirmPassword", value)}
                  />
                </View>

                {signUpError ? <Text style={styles.authFormError}>{signUpError}</Text> : null}

                <Pressable style={styles.authEmailButton} onPress={submitManualSignUp}>
                  <Text style={styles.authEmailButtonText}>Done</Text>
                </Pressable>
              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      );
    }

    if (onboardingStep === "signup-verify") {
      return (
        <SafeAreaView style={styles.authScreen}>
          <Animated.View
            style={[
              styles.authVerificationPage,
              {
                opacity: onboardingOpacity,
                transform: [{ translateX: onboardingTranslateX }]
              }
            ]}
          >
            <Text style={styles.authStepLabel}>Account created</Text>
            <Text style={styles.authVerificationTitle}>Verification email sent, open email to verify.</Text>
            <Text style={styles.authVerificationBody}>
              We prepared a verification email for `{signUpDraft.email.trim().toLowerCase()}` with the welcome line
              "Welcome to Tasky".
            </Text>
            <Pressable style={styles.authEmailButton} onPress={() => goToOnboardingStep("login")}>
              <Text style={styles.authEmailButtonText}>Back to log in</Text>
            </Pressable>
          </Animated.View>
        </SafeAreaView>
      );
    }

    return (
      <SafeAreaView style={styles.authScreen}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.safeArea}
        >
          <ScrollView contentContainerStyle={styles.authWelcomeScrollContent} showsVerticalScrollIndicator={false}>
            <Animated.View
              style={[
                styles.authWelcomePage,
                {
                  opacity: onboardingOpacity,
                  transform: [{ translateX: onboardingTranslateX }]
                }
              ]}
            >
              <Animated.View
                style={[
                  styles.authWelcomeHeader,
                  {
                    opacity: welcomeHeaderOpacity,
                    transform: [{ translateY: welcomeHeaderTranslateY }]
                  }
                ]}
              >
                <Text style={styles.authBrandName}>Tasky</Text>
                <View style={styles.authWelcomeTitleBlock}>
                  <AnimatedTaglineLine text={'" Reclaim your focus,'} progress={taglineScanProgress} />
                  <AnimatedTaglineLine text={'Own your day "'} progress={taglineScanProgress} align="right" />
                </View>
              </Animated.View>

              <Animated.View
                style={[
                  styles.authWelcomeActions,
                  {
                    opacity: welcomeActionsOpacity,
                    transform: [{ translateY: welcomeActionsTranslateY }]
                  }
                ]}
              >
                <Pressable
                  style={styles.authLightEmailButton}
                  onPress={() => {
                    setSignUpError("");
                    setSignUpMessage("");
                    goToOnboardingStep("signup-name");
                  }}
                >
                  <Text style={styles.authLightEmailButtonIcon}>✉</Text>
                  <Text style={styles.authLightEmailButtonText}>Continue with Email</Text>
                </Pressable>

                <Pressable style={styles.authProviderButtonApple} onPress={() => continueWithProvider("apple")}>
                  <AppleBrandMark />
                  <Text style={styles.authProviderButtonAppleText}>Continue with Apple</Text>
                </Pressable>

                <Pressable style={styles.authProviderButtonGoogle} onPress={() => continueWithProvider("google")}>
                  <GoogleBrandMark />
                  <Text style={styles.authProviderButtonGoogleText}>Continue with Google</Text>
                </Pressable>

                {signUpMessage ? <Text style={styles.authProviderNote}>{signUpMessage}</Text> : null}

                <Pressable
                  style={styles.authLoginRow}
                  onPress={() => {
                    setSignUpError("");
                    setSignUpMessage("");
                    goToOnboardingStep("login");
                  }}
                >
                  <Text style={styles.authLoginLabel}>Already have an account?</Text>
                  <Text style={styles.authLoginAction}>Log in</Text>
                </Pressable>
              </Animated.View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  function renderToday() {
    return (
      <>
        <View style={[styles.heroCard, { backgroundColor: theme.surfaceStrong, borderColor: theme.border }]}>
          <Text style={[styles.eyebrow, { color: theme.accent }]}>TODAY</Text>
          <Text style={[styles.heroTitle, { color: theme.text }]}>What matters now?</Text>
          <Text style={[styles.heroBody, { color: theme.textMuted }]}>
            {supportiveLines[new Date().getDate() % supportiveLines.length]}
          </Text>
        </View>

        <Section title="Top 3" subtitle="Picked from priority, deadlines, and effort" theme={theme}>
          {todayTasks.length ? (
            todayTasks.map((task) => (
              <TaskCard key={task.id} task={task} theme={theme} onStatusChange={updateTaskStatus} compact />
            ))
          ) : (
            <EmptyState
              title="Today is open"
              body="Nothing is locked in yet. Pull one strong candidate from your backlog."
              theme={theme}
            />
          )}
        </Section>

        <Section title="Quick Wins" subtitle="Small tasks for low-friction momentum" theme={theme}>
          {quickWins.map((task) => (
            <TaskCard key={task.id} task={task} theme={theme} onStatusChange={updateTaskStatus} compact />
          ))}
        </Section>

        <Section title="Carryover" subtitle="No guilt. Plans change." theme={theme}>
          {carryover.length ? (
            carryover.map((task) => (
              <TaskCard key={task.id} task={task} theme={theme} onStatusChange={updateTaskStatus} compact />
            ))
          ) : (
            <EmptyState
              title="No overdue pressure"
              body="Everything here still looks current enough to plan calmly."
              theme={theme}
            />
          )}
        </Section>
      </>
    );
  }

  function renderBacklog() {
    return (
      <>
        <View style={styles.inlineStats}>
          <View style={[styles.statCard, { backgroundColor: theme.surfaceStrong, borderColor: theme.border }]}>
            <Text style={[styles.statValue, { color: theme.text }]}>{backlogTasks.length}</Text>
            <Text style={[styles.statLabel, { color: theme.textMuted }]}>Active backlog items</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.surfaceStrong, borderColor: theme.border }]}>
            <Text style={[styles.statValue, { color: theme.text }]}>{completedCount}</Text>
            <Text style={[styles.statLabel, { color: theme.textMuted }]}>Completed this run</Text>
          </View>
        </View>

        <Section title="AI Recommended" subtitle="Transparent scoring, easy overrides" theme={theme}>
          {backlogTasks.length ? (
            backlogTasks.map((task) => (
              <TaskCard key={task.id} task={task} theme={theme} onStatusChange={updateTaskStatus} />
            ))
          ) : (
            <EmptyState
              title="Backlog looks light"
              body="Add a task or send something back from Today when it no longer fits."
              theme={theme}
            />
          )}
        </Section>
      </>
    );
  }

  function renderFocus() {
    if (!focusTask) {
      return (
        <EmptyState
          title="No focus task yet"
          body="Choose a task from Today or Backlog and bring it here when you are ready."
          theme={theme}
        />
      );
    }

    return (
      <View style={[styles.focusCard, { backgroundColor: theme.surfaceStrong, borderColor: theme.border }]}>
        <Text style={[styles.eyebrow, { color: theme.accent }]}>FOCUS MODE</Text>
        <Text style={[styles.focusTitle, { color: theme.text }]}>{focusTask.title}</Text>
        <Text style={[styles.focusMeta, { color: theme.textMuted }]}>
          {focusTask.category} · {formatDeadline(focusTask.deadline)}
        </Text>
        {focusTask.description ? (
          <Text style={[styles.focusBody, { color: theme.textMuted }]}>{focusTask.description}</Text>
        ) : null}

        <View style={[styles.breakdownCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.reasonLabel, { color: theme.accent }]}>Smaller next step</Text>
          <Text style={[styles.reasonText, { color: theme.textMuted }]}>
            Open a 20-minute block, finish the first visible chunk, then decide if you want another round.
          </Text>
        </View>

        <View style={styles.taskActions}>
          <ActionChip label="Done" theme={theme} onPress={() => updateTaskStatus(focusTask, "completed")} />
          <ActionChip label="Not now" theme={theme} onPress={() => updateTaskStatus(focusTask, "backlog")} />
          <ActionChip label="Today" theme={theme} onPress={() => updateTaskStatus(focusTask, "today")} />
        </View>
      </View>
    );
  }

  function renderPlan() {
    return (
      <>
        <Section title="Due Soon" subtitle="Today, tomorrow, and this week" theme={theme}>
          {dueSoon.map((task) => (
            <TaskCard key={task.id} task={task} theme={theme} onStatusChange={updateTaskStatus} compact />
          ))}
        </Section>

        <Section title="This Week" subtitle="A realistic set, not an impossible list" theme={theme}>
          {activeTasks
            .filter((task) => task.status === "planned" || task.status === "today")
            .map((task) => (
              <TaskCard key={task.id} task={task} theme={theme} onStatusChange={updateTaskStatus} compact />
            ))}
        </Section>
      </>
    );
  }

  function renderYou() {
    return (
      <>
        <Section title="Tone" subtitle="Gentle guidance stays in control" theme={theme}>
          <View style={[styles.settingRow, { backgroundColor: theme.surfaceStrong, borderColor: theme.border }]}>
            <Text style={[styles.settingLabel, { color: theme.text }]}>AI tone</Text>
            <Text style={[styles.settingValue, { color: theme.textMuted }]}>Gentle</Text>
          </View>
          <View style={[styles.settingRow, { backgroundColor: theme.surfaceStrong, borderColor: theme.border }]}>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Quiet hours</Text>
            <Text style={[styles.settingValue, { color: theme.textMuted }]}>10:00 PM to 7:00 AM</Text>
          </View>
          <View style={[styles.settingRow, { backgroundColor: theme.surfaceStrong, borderColor: theme.border }]}>
            <Text style={[styles.settingLabel, { color: theme.text }]}>Life areas</Text>
            <Text style={[styles.settingValue, { color: theme.textMuted }]}>{defaultCategories.length} active</Text>
          </View>
        </Section>

        <Section title="Weekly Wins" subtitle="Progress without pressure" theme={theme}>
          <View style={[styles.winCard, { backgroundColor: theme.surfaceStrong, borderColor: theme.border }]}>
            <Text style={[styles.winValue, { color: theme.text }]}>{completedCount}</Text>
            <Text style={[styles.winLabel, { color: theme.textMuted }]}>tasks completed in this prototype session</Text>
          </View>
        </Section>
      </>
    );
  }

  function renderTabContent() {
    switch (activeTab) {
      case "Today":
        return renderToday();
      case "Backlog":
        return renderBacklog();
      case "Focus":
        return renderFocus();
      case "Plan":
        return renderPlan();
      case "You":
        return renderYou();
      default:
        return null;
    }
  }

  if (!hasCompletedOnboarding) {
    return renderOnboarding();
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <View style={styles.backgroundBlobWrap}>
        <View style={[styles.backgroundBlobLarge, { backgroundColor: theme.accentMuted }]} />
        <View style={[styles.backgroundBlobSmall, { backgroundColor: theme.surfaceStrong }]} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.appTitle, { color: theme.text }]}>AI Life Backlog</Text>
          <Text style={[styles.appSubtitle, { color: theme.textMuted }]}>
            Friendly prioritization for work, life, and everything in between.
          </Text>
        </View>

        {renderTabContent()}
      </ScrollView>

      <View style={[styles.tabBar, { backgroundColor: theme.surfaceStrong, borderColor: theme.border }]}>
        {tabs.map((tab) => {
          const isActive = tab === activeTab;

          return (
            <Pressable key={tab} style={styles.tabItem} onPress={() => setActiveTab(tab)}>
              <Text style={[styles.tabLabel, { color: isActive ? theme.accent : theme.textMuted }]}>{tab}</Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        style={[styles.fab, { backgroundColor: theme.accent, shadowColor: theme.shadow }]}
        onPress={() => setShowAddModal(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      <Modal animationType="slide" transparent visible={showAddModal} onRequestClose={() => setShowAddModal(false)}>
        <View style={styles.modalScrim}>
          <View style={[styles.modalCard, { backgroundColor: theme.backgroundAlt, borderColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Add a task</Text>
            <Text style={[styles.modalSubtitle, { color: theme.textMuted }]}>
              Capture it fast, then let the backlog hold it for you.
            </Text>

            <TextInput
              placeholder="What needs attention?"
              placeholderTextColor={theme.textMuted}
              style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
              value={draft.title}
              onChangeText={(title) => setDraft((current) => ({ ...current, title }))}
            />

            <TextInput
              placeholder="Deadline (example: 2026-04-24T15:00:00)"
              placeholderTextColor={theme.textMuted}
              style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]}
              value={draft.deadline}
              onChangeText={(deadline) => setDraft((current) => ({ ...current, deadline }))}
            />

            <Text style={[styles.fieldLabel, { color: theme.textMuted }]}>Category</Text>
            <View style={styles.pillRow}>
              {defaultCategories.map((category) => {
                const selected = draft.category === category;

                return (
                  <Pressable
                    key={category}
                    style={[
                      styles.selectionPill,
                      {
                        backgroundColor: selected ? theme.accentMuted : theme.surface,
                        borderColor: theme.border
                      }
                    ]}
                    onPress={() => setDraft((current) => ({ ...current, category }))}
                  >
                    <Text style={{ color: selected ? theme.accent : theme.text }}>{category}</Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={[styles.fieldLabel, { color: theme.textMuted }]}>Priority</Text>
            <View style={styles.row}>
              {(["low", "medium", "high"] as TaskPriority[]).map((priority) => {
                const selected = draft.priority === priority;

                return (
                  <Pressable
                    key={priority}
                    style={[
                      styles.segment,
                      {
                        backgroundColor: selected ? theme.accentMuted : theme.surface,
                        borderColor: theme.border
                      }
                    ]}
                    onPress={() => setDraft((current) => ({ ...current, priority }))}
                  >
                    <Text style={{ color: selected ? theme.accent : theme.text }}>{priority}</Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={[styles.fieldLabel, { color: theme.textMuted }]}>Effort</Text>
            <View style={styles.row}>
              {[5, 15, 30, 60].map((effort) => {
                const selected = draft.effort === effort;

                return (
                  <Pressable
                    key={effort}
                    style={[
                      styles.segment,
                      {
                        backgroundColor: selected ? theme.accentMuted : theme.surface,
                        borderColor: theme.border
                      }
                    ]}
                    onPress={() => setDraft((current) => ({ ...current, effort: effort as TaskEffort }))}
                  >
                    <Text style={{ color: selected ? theme.accent : theme.text }}>{effort}m</Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalButton, { backgroundColor: theme.surface, borderColor: theme.border }]}
                onPress={() => setShowAddModal(false)}
              >
                <Text style={{ color: theme.text }}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.modalButton, { backgroundColor: theme.accent, borderColor: theme.accent }]}
                onPress={createTask}
              >
                <Text style={styles.modalButtonPrimaryText}>Save task</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1
  },
  authWelcomeScrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 32
  },
  authWelcomePage: {
    flex: 1,
    justifyContent: "space-between"
  },
  authWelcomeHeader: {
    paddingTop: 20,
    gap: 18
  },
  authBrandName: {
    color: "#111111",
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: -0.4
  },
  authWelcomeTitle: {
    color: "#111111",
    fontSize: 38,
    lineHeight: 44,
    fontWeight: "800",
    letterSpacing: -1.2,
    maxWidth: 320
  },
  authWelcomeTitleBlock: {
    gap: 6
  },
  animatedLineRow: {
    flexDirection: "row",
    flexWrap: "nowrap"
  },
  animatedLineRowRight: {
    marginLeft: 44
  },
  authWelcomeTitleAnimated: {
    fontSize: 38,
    lineHeight: 44,
    fontWeight: "800",
    letterSpacing: -1.2,
    fontStyle: "italic"
  },
  authWelcomeBody: {
    color: "#66605a",
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 320
  },
  authWelcomeActions: {
    gap: 14,
    paddingBottom: 8
  },
  authLightEmailButton: {
    minHeight: 58,
    borderRadius: 999,
    backgroundColor: "#dff2ec",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10
  },
  authLightEmailButtonIcon: {
    color: "#143c34",
    fontSize: 17,
    fontWeight: "700"
  },
  authLightEmailButtonText: {
    color: "#143c34",
    fontSize: 16,
    fontWeight: "700"
  },
  authProviderButtonApple: {
    minHeight: 58,
    borderRadius: 999,
    backgroundColor: "#0f0f10",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10
  },
  authProviderButtonAppleText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700"
  },
  authProviderButtonGoogle: {
    minHeight: 58,
    borderRadius: 999,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e8e2db",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12
  },
  authProviderButtonGoogleText: {
    color: "#222222",
    fontSize: 16,
    fontWeight: "700"
  },
  appleBrandMark: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "700"
  },
  googleBrandMark: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center"
  },
  googleBrandBlue: {
    color: "#4285F4",
    fontSize: 20,
    fontWeight: "700"
  },
  googleBrandDotRed: {
    position: "absolute",
    top: 4,
    right: 2,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#EA4335"
  },
  googleBrandDotYellow: {
    position: "absolute",
    bottom: 3,
    right: 5,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#FBBC05"
  },
  googleBrandDotGreen: {
    position: "absolute",
    bottom: 6,
    left: 3,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#34A853"
  },
  authProviderNote: {
    color: "#7b6f66",
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 2
  },
  authFlowScrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 28
  },
  authFlowPage: {
    flex: 1
  },
  authFlowHeader: {
    gap: 10,
    paddingTop: 12,
    marginBottom: 28
  },
  authStepLabel: {
    color: "#7d746c",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.4,
    textTransform: "uppercase"
  },
  authFlowTitle: {
    color: "#111111",
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "800",
    letterSpacing: -1
  },
  authFlowBody: {
    color: "#6d665f",
    fontSize: 15,
    lineHeight: 23,
    maxWidth: 320
  },
  authFieldsStack: {
    gap: 14,
    marginBottom: 18
  },
  forgotPasswordLinkWrap: {
    alignSelf: "flex-start",
    marginTop: -4,
    marginBottom: 16
  },
  forgotPasswordLink: {
    color: "#63aeea",
    fontSize: 14,
    fontWeight: "600"
  },
  authVerificationPage: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 16
  },
  authVerificationTitle: {
    color: "#111111",
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "800",
    letterSpacing: -1
  },
  authVerificationBody: {
    color: "#6d665f",
    fontSize: 15,
    lineHeight: 23
  },
  authValidityNote: {
    color: "#63aeea",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600"
  },
  authScreen: {
    flex: 1,
    backgroundColor: "#ffffff"
  },
  authLoginRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 18
  },
  authLoginLabel: {
    color: "#7d736a",
    fontSize: 14
  },
  authLoginAction: {
    color: "#d1492f",
    fontSize: 14,
    fontWeight: "700"
  },
  authFormWrap: {
    width: "100%",
    maxWidth: 390,
    alignSelf: "center"
  },
  authBackLink: {
    alignSelf: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 2,
    marginBottom: 10
  },
  authBackLinkText: {
    color: "#8b6053",
    fontSize: 15,
    fontWeight: "600"
  },
  authInput: {
    borderColor: "#e7ddd5",
    backgroundColor: "#fff8f3"
  },
  authFormError: {
    color: "#c55b42",
    fontSize: 13,
    lineHeight: 18
  },
  authEmailButton: {
    minHeight: 54,
    borderRadius: 18,
    backgroundColor: "#a8d9c8",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#a55a47",
    shadowOpacity: 0.16,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 8
    },
    elevation: 5
  },
  authEmailButtonText: {
    color: "#143c34",
    fontSize: 16,
    fontWeight: "700"
  },
  authSwitchText: {
    color: "#d1492f",
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center"
  },
  backgroundBlobWrap: {
    ...StyleSheet.absoluteFillObject
  },
  backgroundBlobLarge: {
    position: "absolute",
    top: 40,
    right: -20,
    width: 220,
    height: 220,
    borderRadius: 999
  },
  backgroundBlobSmall: {
    position: "absolute",
    top: 240,
    left: -30,
    width: 160,
    height: 160,
    borderRadius: 999
  },
  onboardingGlowTop: {
    position: "absolute",
    top: 40,
    right: -50,
    width: 260,
    height: 260,
    borderRadius: 999
  },
  onboardingGlowBottom: {
    position: "absolute",
    bottom: 120,
    left: -40,
    width: 220,
    height: 220,
    borderRadius: 999
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 120,
    gap: 24
  },
  onboardingScrollContent: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 40,
    gap: 22
  },
  header: {
    gap: 8
  },
  onboardingHeader: {
    gap: 10
  },
  appTitle: {
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: -0.8
  },
  onboardingTitle: {
    fontSize: 38,
    fontWeight: "700",
    letterSpacing: -1.2,
    lineHeight: 44
  },
  appSubtitle: {
    fontSize: 15,
    lineHeight: 22
  },
  onboardingBody: {
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 340
  },
  heroCard: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 22,
    gap: 8
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: "700",
    letterSpacing: -0.9
  },
  heroBody: {
    fontSize: 16,
    lineHeight: 24
  },
  section: {
    gap: 14
  },
  sectionHeader: {
    gap: 4
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: -0.6
  },
  onboardingFeatureGrid: {
    flexDirection: "row",
    gap: 12
  },
  featureCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 24,
    padding: 16,
    gap: 8
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "700"
  },
  featureBody: {
    fontSize: 14,
    lineHeight: 20
  },
  onboardingCard: {
    borderWidth: 1,
    borderRadius: 30,
    padding: 20,
    gap: 14
  },
  onboardingCardTitle: {
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -0.8
  },
  onboardingCardBody: {
    fontSize: 14,
    lineHeight: 21
  },
  sectionSubtitle: {
    fontSize: 14,
    lineHeight: 20
  },
  card: {
    borderWidth: 1,
    borderRadius: 24,
    gap: 14,
    marginBottom: 12
  },
  taskHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12
  },
  priorityDot: {
    width: 12,
    height: 12,
    borderRadius: 999,
    marginTop: 5
  },
  taskTitleWrap: {
    flex: 1,
    gap: 4
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 24
  },
  taskMeta: {
    fontSize: 13,
    textTransform: "capitalize"
  },
  taskDescription: {
    fontSize: 14,
    lineHeight: 20
  },
  taskFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12
  },
  deadline: {
    flex: 1,
    fontSize: 13
  },
  effortPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  effortText: {
    fontSize: 12,
    fontWeight: "700"
  },
  reasonBox: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 12,
    gap: 6
  },
  reasonLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.6
  },
  reasonText: {
    fontSize: 13,
    lineHeight: 19
  },
  taskActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  actionChip: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999
  },
  actionChipText: {
    fontSize: 13,
    fontWeight: "600"
  },
  emptyState: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
    gap: 6
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "600"
  },
  emptyBody: {
    fontSize: 14,
    lineHeight: 20
  },
  inlineStats: {
    flexDirection: "row",
    gap: 12
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    gap: 6
  },
  statValue: {
    fontSize: 28,
    fontWeight: "700"
  },
  statLabel: {
    fontSize: 13,
    lineHeight: 18
  },
  focusCard: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 22,
    gap: 16
  },
  focusTitle: {
    fontSize: 28,
    fontWeight: "700",
    lineHeight: 36
  },
  focusMeta: {
    fontSize: 14
  },
  focusBody: {
    fontSize: 15,
    lineHeight: 23
  },
  breakdownCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    gap: 8
  },
  settingRow: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "600"
  },
  settingValue: {
    fontSize: 14
  },
  winCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 22,
    gap: 8,
    alignItems: "flex-start"
  },
  winValue: {
    fontSize: 40,
    fontWeight: "700"
  },
  winLabel: {
    fontSize: 14,
    lineHeight: 20
  },
  tabBar: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 20,
    borderWidth: 1,
    borderRadius: 28,
    paddingVertical: 12,
    paddingHorizontal: 8,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 6
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: "700"
  },
  fab: {
    position: "absolute",
    right: 28,
    bottom: 92,
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8
    },
    elevation: 6
  },
  fabText: {
    color: "#ffffff",
    fontSize: 30,
    lineHeight: 34,
    fontWeight: "500"
  },
  modalScrim: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(20, 18, 15, 0.38)"
  },
  modalCard: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 34,
    borderWidth: 1,
    gap: 14
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "700"
  },
  modalSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 6
  },
  input: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15
  },
  nameRow: {
    flexDirection: "row",
    gap: 10
  },
  halfInput: {
    flex: 1
  },
  formError: {
    fontSize: 13,
    lineHeight: 18
  },
  formSuccess: {
    fontSize: 13,
    lineHeight: 18
  },
  primarySignUpButton: {
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    shadowOpacity: 0.16,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 8
    },
    elevation: 6
  },
  primarySignUpButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700"
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 4
  },
  dividerLine: {
    flex: 1,
    height: 1
  },
  dividerText: {
    fontSize: 13
  },
  socialButtons: {
    gap: 10
  },
  socialButton: {
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  socialBadge: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center"
  },
  socialBadgeText: {
    fontSize: 16,
    fontWeight: "700"
  },
  socialButtonText: {
    fontSize: 15,
    fontWeight: "600"
  },
  onboardingFootnote: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 4
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  row: {
    flexDirection: "row",
    gap: 10
  },
  selectionPill: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  segment: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    alignItems: "center",
    paddingVertical: 12
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 6
  },
  modalButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    alignItems: "center",
    paddingVertical: 14
  },
  modalButtonPrimaryText: {
    color: "#ffffff",
    fontWeight: "700"
  }
});
