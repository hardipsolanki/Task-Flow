import FeaturedTaskCard from "@/components/home/FeaturedTaskCard";
import Header from "@/components/common/Header";
import StatsCards from "@/components/home/StatsCards";
import { TEXTS } from "@/constants/text";
import React from "react";
import { FlatList, View, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProjectsSection from "@/components/home/ProjectsSection";
import UpcomingTodaySection from "@/components/home/UpcomingTodaySection";
import FloatingActionButton from "@/components/home/FloatingActionButton";
import { COLORS } from "@/theme/colors";
import { SPACING } from "@/theme/spacing";
import { useRouter } from "expo-router";
import { ROUTES_PATH } from "@/constants";
const data = [1];

const Home = () => {
    const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <Header />

      <FlatList
        data={data}
        keyExtractor={(item) => String(item)}
        ListHeaderComponent={<></>}
        renderItem={() => (
          <View>
            <StatsCards data={TEXTS.HOME.stats} />

            <FeaturedTaskCard
              badge={TEXTS.HOME.featured.badge}
              title={TEXTS.HOME.featured.title}
              subtitle={TEXTS.HOME.featured.subtitle}
              button={TEXTS.HOME.featured.button}
            />
            <ProjectsSection
              title={TEXTS.HOME.projectsTitle}
              seeAll={TEXTS.HOME.seeAll}
              projects={TEXTS.HOME.projects as any}
            />

            <UpcomingTodaySection
              title={TEXTS.HOME.upcomingTitle}
              items={TEXTS.HOME.timeline}
            />
          </View>
        )}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />

      <FloatingActionButton onPress={() => router.push(ROUTES_PATH.addProject)} />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    paddingBottom: SPACING["3xl"],
  },
});
